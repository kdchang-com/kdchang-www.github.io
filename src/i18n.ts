import { translate } from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

/** Chinese text is the key; English lives in i18n/en/code.json. */
export const t = (message: string): string => translate({ message });

/**
 * Pages translated into English, relative to the locale's base URL. Posts are
 * not: /en/blog shows the Chinese text in an English interface, and names the
 * Chinese page as its canonical URL so search engines don't see duplicates.
 */
const TRANSLATED_PATHS = ["", "about", "projects"];

export const isTranslatedPath = (suffix: string): boolean =>
  TRANSLATED_PATHS.includes(suffix.replace(/^\/|\/$/g, ""));

/** Path relative to the locale's base URL. Handles "/en" as well as "/en/". */
export const localPath = (pathname: string, baseUrl: string): string =>
  `${pathname}/`.startsWith(baseUrl) ? pathname.slice(baseUrl.length) : pathname;

/** Whether both languages have a page at this path, translated or not. */
export const existsInAllLocales = (suffix: string): boolean =>
  isTranslatedPath(suffix) || /^\/?(blog(\/|$)|search\/?$)/.test(suffix);

export function useIsEnglish(): boolean {
  return useDocusaurusContext().i18n.currentLocale === "en";
}
