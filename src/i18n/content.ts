import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "./config";

type LocalizedCollection = "services" | "experience" | "projects";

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
