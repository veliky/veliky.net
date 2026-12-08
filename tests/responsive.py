#!/usr/bin/env python3
"""Responsive layout check for veliky.net (no repo dependencies).

For every page type x viewport x theme it checks:
  * no horizontal page overflow (scrollWidth <= innerWidth)
  * no visible element sticking out of the viewport sideways
  * header and navigation: no overlapping controls, nothing cut off, and a
    sticky header never takes more than 15% of the viewport height
  * (menu viewports) the opened mobile menu fits, or the header is not sticky
  * no overlapping text/media blocks inside <main> (tile captions excepted)
  * no text cut off by overflow:hidden containers
and saves a screenshot of each combination.

Usage:
  pip install playwright && playwright install chromium
  pnpm build
  python tests/responsive.py [--dist dist] [--out shots] [--chrome /path/to/chrome]
        [--viewports all|quick] [--only home,ignet]
Exit code is 1 when any check fails.
"""
import argparse, http.server, json, os, socketserver, sys, threading, time
from functools import partial
from playwright.sync_api import sync_playwright

# (width, height, label). From StatCounter (Nov 2025 - Nov 2026) plus the
# common devices in the brief; landscape phones/tablets included.
VIEWPORTS = [
    # desktop / laptop
    (1920, 1080, "desktop"), (2560, 1440, "desktop"), (1536, 864, "desktop"),
    (1366, 768, "desktop"), (1440, 900, "desktop"), (1280, 720, "desktop"),
    (3440, 1440, "ultrawide"), (3840, 2160, "4k"), (1600, 900, "desktop"),
    (1680, 1050, "desktop"), (1280, 800, "desktop"), (1470, 956, "laptop"),
    (1280, 1200, "desktop"), (800, 600, "small-desktop"),
    (900, 700, "small-desktop"), (960, 540, "small-desktop"), (992, 600, "small-desktop"),
    # tablets
    (768, 1024, "tablet"), (1024, 768, "tablet-land"), (820, 1180, "tablet"),
    (1180, 820, "tablet-land"), (810, 1080, "tablet"), (800, 1280, "tablet"),
    (1280, 800, "tablet-land"), (834, 1194, "tablet"), (1024, 1366, "tablet"),
    (601, 1007, "tablet-small"), (1180, 688, "tablet-land"),
    # phones, portrait
    (360, 800, "phone"), (390, 844, "phone"), (393, 873, "phone"),
    (412, 915, "phone"), (375, 667, "phone"), (320, 568, "phone-small"),
    (414, 896, "phone"), (360, 780, "phone"), (385, 854, "phone"),
    (430, 932, "phone"), (375, 812, "phone"),
    # phones, landscape
    (844, 390, "phone-land"), (667, 375, "phone-land"), (915, 412, "phone-land"),
    (568, 320, "phone-land"), (932, 430, "phone-land"),
]
QUICK = [(1920, 1080, "d"), (1366, 768, "d"), (1024, 768, "t"), (768, 1024, "t"),
         (390, 844, "p"), (320, 568, "p"), (667, 375, "pl"), (844, 390, "pl")]
PAGES = {
    "home": "/", "experience": "/experience/", "ignet": "/experience/ignet/",
    "projects": "/projects/", "home-ru": "/ru/", "home-es": "/es/",
}

JS_CHECK = r"""
() => {
  const out = [];
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const de = document.documentElement;
  if (de.scrollWidth > window.innerWidth + 0.5)
    out.push(`page overflow: scrollWidth ${de.scrollWidth} > innerWidth ${window.innerWidth}`);
  const vis = (e) => {
    const cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;      // sr-only etc.
    if (e.closest('details:not([open]) > :not(summary)')) return false;
    return true;
  };
  const name = (e) => e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/)[0] : '') + ' "' + (e.textContent || '').trim().slice(0, 30) + '"';
  const all = [...document.querySelectorAll('body *')].filter(vis);
  // 1. sticking out sideways (ignore anything inside a clipping ancestor)
  const clipped = (e) => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a); if (o.overflowX !== 'visible') return true; } return false; };
  for (const e of all) {
    const r = e.getBoundingClientRect();
    if ((r.right > vw + 1 || r.left < -1) && !clipped(e)) out.push('sticks out: ' + name(e) + ` [${Math.round(r.left)}..${Math.round(r.right)} of ${vw}]`);
  }
  // 2. header controls
  const header = document.querySelector('.site-header');
  const hr = header.getBoundingClientRect();
  const ctrls = [...header.querySelectorAll('a, button')].filter(vis);
  for (const c of ctrls) {
    const r = c.getBoundingClientRect();
    if (r.left < -1 || r.right > vw + 1 || r.bottom > hr.bottom + 1 || r.top < hr.top - 1) out.push('header control outside header: ' + name(c));
  }
  for (let i = 0; i < ctrls.length; i++) for (let j = i + 1; j < ctrls.length; j++) {
    const a = ctrls[i].getBoundingClientRect(), b = ctrls[j].getBoundingClientRect();
    if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1 && !ctrls[i].contains(ctrls[j]) && !ctrls[j].contains(ctrls[i]))
      out.push('header controls overlap: ' + name(ctrls[i]) + ' / ' + name(ctrls[j]));
  }
  if (getComputedStyle(header).position === 'sticky' && hr.height > vh * 0.15) out.push(`sticky header too tall: ${Math.round(hr.height)}px of ${vh}px`);
  // 3. overlapping blocks inside main (tile captions overlay images on purpose)
  const main = document.querySelector('main');
  const blocks = [...main.querySelectorAll('h1,h2,h3,p,li,img,summary,.btn,.link-more,.chips,.facts')].filter(vis)
    .filter((e) => !e.closest('.tile') && !e.closest('.portrait'));
  for (let i = 0; i < blocks.length; i++) for (let j = i + 1; j < blocks.length; j++) {
    const A = blocks[i], B = blocks[j];
    if (A.contains(B) || B.contains(A)) continue;
    const a = A.getBoundingClientRect(), b = B.getBoundingClientRect();
    const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (ox > 2 && oy > 2) out.push('overlap: ' + name(A) + ' / ' + name(B));
  }
  // 4. cut-off text
  for (const e of all) {
    const cs = getComputedStyle(e);
    if (e.closest('.tile') && e.closest('.details')) continue;           // collapsed by design
    const hides = (v) => v !== 'visible';
    if (hides(cs.overflowX) && e.scrollWidth > e.clientWidth + 1 && e.textContent.trim() && !e.matches('img,.shot,.portrait,.tile'))
      out.push('text cut horizontally: ' + name(e));
    if (hides(cs.overflowY) && e.scrollHeight > e.clientHeight + 1 && e.textContent.trim() && !e.matches('img,.shot,.portrait,.tile,.band'))
      out.push('text cut vertically: ' + name(e));
    if (cs.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) out.push('ellipsis truncation: ' + name(e));
  }
  return out;
}
"""

JS_MENU = r"""
() => {
  const out = [];
  const header = document.querySelector('.site-header');
  const vh = window.innerHeight, vw = document.documentElement.clientWidth;
  const sticky = getComputedStyle(header).position === 'sticky';
  const hr = header.getBoundingClientRect();
  if (sticky && hr.height > vh - 8) out.push(`open menu covers the whole screen (header ${Math.round(hr.height)}px of ${vh}px)`);
  for (const a of header.querySelectorAll('.menu a, .menu button')) {
    const r = a.getBoundingClientRect();
    if (r.width < 2) continue;
    if (r.right > vw + 1 || r.left < -1) out.push('menu item sideways outside: ' + a.textContent.trim());
    if (sticky && r.bottom > vh + 1) out.push('menu item below viewport (unreachable while sticky): ' + a.textContent.trim());
  }
  return out;
}
"""


def serve(dist, port):
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    socketserver.ThreadingTCPServer.daemon_threads = True
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(("127.0.0.1", port), partial(H, directory=dist))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist", default="dist")
    ap.add_argument("--out", default="test-shots")
    ap.add_argument("--chrome", default=None)
    ap.add_argument("--viewports", default="all")
    ap.add_argument("--only", default="")
    ap.add_argument("--port", type=int, default=4398)
    ap.add_argument("--no-shots", action="store_true")
    a = ap.parse_args()
    vps = VIEWPORTS if a.viewports == "all" else QUICK
    pages = {k: v for k, v in PAGES.items() if not a.only or k in a.only.split(",")}
    os.makedirs(a.out, exist_ok=True)
    srv = serve(os.path.abspath(a.dist), a.port)
    base = f"http://127.0.0.1:{a.port}"
    total = failed = 0
    failures = []
    t0 = time.time()
    try:
        with sync_playwright() as p:
            kw = {"args": ["--no-sandbox"]}
            if a.chrome:
                kw["executable_path"] = a.chrome
            b = p.chromium.launch(**kw)
            for (w, h, label) in vps:
                touch = w < 1024 and label.startswith(("phone", "tablet", "p", "t"))
                for scheme in ("dark", "light"):
                    ctx = b.new_context(viewport={"width": w, "height": h}, color_scheme=scheme,
                                        device_scale_factor=1, has_touch=touch, is_mobile=touch and w < 800)
                    pg = ctx.new_page()
                    for pname, path in pages.items():
                        total += 1
                        issues = []
                        pg.goto(base + path, wait_until="load")
                        pg.evaluate("document.fonts.ready")
                        pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>{i.loading='eager'})")
                        try:
                            pg.wait_for_function("[...document.images].every(i=>i.complete&&i.naturalWidth>0)", timeout=8000)
                        except Exception:
                            issues.append("images did not load")
                        pg.wait_for_timeout(150)
                        issues += pg.evaluate(JS_CHECK)
                        if pg.query_selector(".menu-btn") and pg.is_visible(".menu-btn"):
                            pg.click(".menu-btn")
                            pg.wait_for_timeout(80)
                            issues += ["[menu open] " + i for i in pg.evaluate(JS_MENU)]
                            if not a.no_shots and pname == "home":
                                pg.screenshot(path=f"{a.out}/{pname}-{scheme}-{w}x{h}-menu.png")
                            pg.click(".menu-btn")
                        if not a.no_shots:
                            pg.screenshot(path=f"{a.out}/{pname}-{scheme}-{w}x{h}.png", full_page=True)
                        if issues:
                            failed += 1
                            failures.append({"page": pname, "viewport": f"{w}x{h}", "theme": scheme, "issues": sorted(set(issues))[:12]})
                    ctx.close()
            b.close()
    finally:
        srv.shutdown()
        srv.server_close()
    for f in failures:
        print(f"FAIL {f['page']} {f['viewport']} {f['theme']}")
        for i in f["issues"]:
            print("   -", i)
    print(f"\n{total - failed}/{total} passed, {failed} failed ({len(vps)} viewports x 2 themes x {len(pages)} pages) in {time.time()-t0:.0f}s")
    json.dump(failures, open(os.path.join(a.out, "failures.json"), "w"), indent=1, ensure_ascii=False)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
