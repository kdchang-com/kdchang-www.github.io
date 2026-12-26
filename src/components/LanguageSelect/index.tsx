import type { ReactNode } from "react";
import { useLocation } from "@docusaurus/router";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { Globe } from "lucide-react";
import { existsInAllLocales, localPath } from "@site/src/i18n";
import styles from "./styles.module.css";

export default function LanguageSelect(): ReactNode {
  const {
    siteConfig: { baseUrl },
    i18n: { currentLocale, locales, localeConfigs },
  } = useDocusaurusContext();
  const { pathname } = useLocation();
  const suffix = localPath(pathname, baseUrl);

  const switchTo = (locale: string) => {
    // Pages missing in the other language go to that language's home page.
    const target = existsInAllLocales(suffix) ? suffix : "";
    window.location.assign(`${localeConfigs[locale].baseUrl}${target}`);
  };

  return (
    <label className={styles.wrapper}>
      <Globe className={styles.icon} size={16} aria-hidden />
      <span className={styles.srOnly}>語言 Language</span>
      <select
        className={styles.select}
        value={currentLocale}
        onChange={(e) => switchTo(e.target.value)}
      >
        {locales.map((locale) => (
          <option
            key={locale}
            value={locale}
            lang={localeConfigs[locale].htmlLang}
          >
            {localeConfigs[locale].label}
          </option>
        ))}
      </select>
    </label>
  );
}
