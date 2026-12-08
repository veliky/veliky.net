import { getCollection, type CollectionEntry } from "astro:content";
import { localizedPath, type Locale } from "./config";

type LocalizedCollection = "services" | "experience" | "work" | "projects";

/** Entries of a collection for one locale, sorted by `order`. */
export async function byLocale<C extends LocalizedCollection>(
  collection: C,
  locale: Locale,
): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(
    collection,
    ({ data }: CollectionEntry<C>) => data.locale === locale,
  );
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** URL of an employer page, e.g. /ru/experience/ignet/. */
export function employerPath(locale: Locale, key: string): string {
  return localizedPath(locale, `/experience/${key}/`);
}

/**
 * Featured projects for the home page: work projects first (newest employer
 * first), then pet projects. Each item carries the employer for work ones.
 */
export async function featuredProjects(locale: Locale) {
  const [experience, work, pets] = await Promise.all([
    byLocale("experience", locale),
    byLocale("work", locale),
    byLocale("projects", locale),
  ]);
  const employerOrder = new Map(experience.map((e) => [e.data.key, e]));
  const featuredWork = work
    .filter((w) => w.data.featured)
    .sort(
      (a, b) =>
        (employerOrder.get(a.data.employer)?.data.order ?? 0) -
          (employerOrder.get(b.data.employer)?.data.order ?? 0) ||
        a.data.order - b.data.order,
    )
    .map((entry) => ({
      kind: "work" as const,
      entry,
      employer: employerOrder.get(entry.data.employer),
    }));
  const featuredPets = pets
    .filter((p) => p.data.featured)
    .map((entry) => ({ kind: "pet" as const, entry, employer: undefined }));
  return [...featuredWork, ...featuredPets];
}
