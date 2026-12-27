import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const SUPPORT_URL = "https://portaly.cc/kdchang.labs/support";
const COFFEE_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/></svg>';
const supportButton = (className: string) =>
  `<a class="${className}" href="${SUPPORT_URL}" target="_blank" rel="noopener noreferrer">${COFFEE_ICON}<span>${L("贊助我喝杯咖啡", "Buy me a coffee")}</span></a>`;
import * as fs from "fs";
import * as path from "path";
import { parseFrontMatter } from "./seo/frontMatter";
import remarkSeo from "./seo/remarkSeo";
import llmsTxtPlugin from "./seo/llmsTxt";
import pruneStaticPlugin from "./seo/pruneStatic";

// Docusaurus loads this file once per locale it builds.
const isEnglish = process.env.DOCUSAURUS_CURRENT_LOCALE === "en";
const L = (zh: string, en: string) => (isEnglish ? en : zh);

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)
// Function to read blog post date from frontmatter
// `last_update.date`, set by hand when a post is substantially revised
function getBlogPostUpdate(slug: string): string | null {
  const file = path.join(__dirname, "blog", `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const match = fs
    .readFileSync(file, "utf-8")
    .match(/^---\n[\s\S]*?\nlast_update:\n\s+date:\s*(\S+)[\s\S]*?\n---/);
  return match?.[1] ?? null;
}

function getBlogPostDate(slug: string): string | null {
  try {
    const blogPath = path.join(__dirname, "blog", `${slug}.md`);
    if (!fs.existsSync(blogPath)) {
      return null;
    }

    const content = fs.readFileSync(blogPath, "utf-8");
    const frontmatterMatch = content.match(/^---\s*\n([\s\S]*?)\n---/);

    if (frontmatterMatch) {
      const frontmatter = frontmatterMatch[1];
      const dateMatch = frontmatter.match(/date:\s*(.+)/);

      if (dateMatch) {
        return dateMatch[1].trim();
      }
    }

    return null;
  } catch (error) {
    console.log(`Error reading blog post ${slug}:`, error);
    return null;
  }
}

// Function to format date for Jekyll-style URL
function formatJekyllDate(dateString: string): string | null {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return null;
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `/${year}/${month}/${day}`;
  } catch (error) {
    return null;
  }
}

const config: Config = {
  title: L("KD Chang 張凱迪", "KD Chang"),
  tagline: L(
    "用 Builder 思維打造人們喜愛的產品、內容和社群。幫助更多人解決職場和人生難題，成為更好的自己",
    "Building products, content and communities people love, and helping more people work through career and life challenges",
  ),
  headTags: [
    {
      tagName: "link",
      attributes: {
        rel: "icon",
        href: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    },
  ],

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://www.kdchang.com",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",
  trailingSlash: false,
  deploymentBranch: "gh-pages",
  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "kdchang-com", // Usually your GitHub org/user name.
  projectName: "kdchang-www.github.io", // repo

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "zh-Hant",
    locales: ["zh-Hant", "en"],
    localeConfigs: {
      "zh-Hant": { label: "繁體中文", htmlLang: "zh-TW" },
      en: { label: "English", htmlLang: "en" },
    },
  },
  markdown: {
    parseFrontMatter,
    hooks: {
      onBrokenMarkdownImages: () => {
        return;
      },
    },
  },
  presets: [
    [
      "@docusaurus/preset-classic",
      {
        googleTagManager: {
          containerId: "GTM-K6D3LZ65", // GTM
        },
        // Docs are Chinese only.
        docs: isEnglish ? false : {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "/resources",
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: undefined,
        },
        sitemap: {
          lastmod: "date",
          changefreq: null,
          priority: null,
          ignorePatterns: [
            "/search",
            "/en/search",
            // Untranslated: canonical is the Chinese page (see src/i18n.ts).
            "/en/blog",
            "/en/blog/**",
            "/blog/page/**", "/blog/tags/**/page/**"],
          // Use each post's own date: git dates only reflect bulk imports.
          createSitemapItems: async ({ defaultCreateSitemapItems, ...rest }) => {
            const items = await defaultCreateSitemapItems(rest);
            return items.map((item) => {
              const slug = item.url.match(/\/blog\/([^/]+)$/)?.[1];
              const date =
                slug && (getBlogPostUpdate(slug) ?? getBlogPostDate(slug));
              return { ...item, lastmod: date ? date.slice(0, 10) : null };
            });
          },
        },
        blog: {
          blogTitle: L("閱讀筆記、產品管理與職涯成長文章", "Reading Notes, Product Management and Career Growth"),
          blogDescription: L(
            "KD Chang 張凱迪的文章列表：職場、心理勵志、商業與理財好書的閱讀心得筆記，以及產品經理、專案管理、敏捷開發與生成式 AI 的學習整理。",
            "Notes on books about careers, psychology, business and money, plus writing on product management, project management, agile and generative AI.",
          ),
          // Preview up to the first section heading that follows real prose,
          // so list pages don't repeat whole articles.
          truncateMarker:
            /<!--\s*truncate\s*-->|\n(?=#{1,6} )(?<=\n[^#\s`!>a-z-][^\n]{39,}\n[\s\S]*)/,
          beforeDefaultRemarkPlugins: [remarkSeo],
          showReadingTime: true,
          blogSidebarCount: 10,
          blogSidebarTitle: L("最新文章", "Latest posts"),
          postsPerPage: 10,
          blogPostComponent: "@theme/BlogPostPage",
          blogListComponent: "@theme/BlogListPage",
          blogTagsListComponent: "@theme/BlogTagsListPage",
          blogTagsPostsComponent: "@theme/BlogTagsPostsPage",

          feedOptions: {
            type: isEnglish ? null : ["rss", "atom"],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: undefined,
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        pages: {
          exclude: [
            "**/_*.{js,jsx,ts,tsx,md,mdx}",
            "**/_*/**",
            "**/*.test.{js,jsx,ts,tsx}",
            "**/__tests__/**",
            ...(isEnglish ? ["bookstore.md", "privacy.mdx"] : []),
          ],
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],
  plugins: [
    isEnglish ? pruneStaticPlugin : llmsTxtPlugin,
    [
      "@easyops-cn/docusaurus-search-local",
      {
        // index hash
        hashed: true,
        // language
        language: ["en", "zh"],
        // highlight term
        highlightSearchTermsOnTargetPage: false,
        // docs route base path
        docsRouteBasePath: "/resources",
        blogRouteBasePath: "/blog",
        indexDocs: !isEnglish,
        indexPages: isEnglish,
      },
    ],
    [
      "@docusaurus/plugin-client-redirects",
      {
        createRedirects(existingPath) {
          // The old URLs only ever existed for the Chinese site.
          if (isEnglish) return undefined;

          const redirects = [];

          if (existingPath.includes("/blog/")) {
            // Extract post slug from blog path
            const blogPostMatch = existingPath.match(/\/blog\/(.+)/);
            if (blogPostMatch) {
              const postSlug = blogPostMatch[1];

              // Read the actual blog post date and create Jekyll-style redirect
              const dateString = getBlogPostDate(postSlug);
              if (dateString) {
                const jekyllDatePath = formatJekyllDate(dateString);
                if (jekyllDatePath) {
                  // Create Jekyll-style redirect: /YYYY/MM/DD/post-slug/
                  redirects.push(`${jekyllDatePath}/${postSlug}/`);
                }
              }
            }

            // Handle direct slug redirects (without /blog prefix)
            const pathWithoutBlog = existingPath.replace("/blog/", "/");
            redirects.push(pathWithoutBlog);

            return redirects;
          }

          if (existingPath.includes("/blog/tags/")) {
            return [existingPath.replace("/blog/tags/", "/tag/")];
          }

          return undefined;
        },
      },
    ],
  ],
  themeConfig: {
    // Replace with your project's social card
    image: "https://www.kdchang.com/img/logo.png",
    // colorMode: {
    //   respectPrefersColorScheme: true,
    // },
    // algolia: {
    //   appId: "HHT6LFI2CT",
    //   apiKey: "ff0205c345c78cc43d0b19adf2c47826",
    //   indexName: "prod_NAME",
    //   contextualSearch: true,
    //   searchPagePath: "search",
    // },
    colorMode: {
      defaultMode: "light",
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: "KD Chang",
      // logo: {
      //   alt: "KD Chang",
      //   src: "img/logo.png",
      // },
      items: [
        { to: "blog", label: L("最新文章", "Blog"), position: "left" },
        { to: "/projects", label: L("產品專案", "Projects"), position: "left" },
        { to: "/about", label: L("關於本站", "About"), position: "left" },
        {
          type: "html",
          position: "right",
          value: supportButton("support-btn support-btn--nav"),
        },
        // {`
        //   type: "docSidebar",
        //   sidebarId: "tutorialSidebar",
        //   position: "left",
        //   label: "職涯技能樹",
        // },
        // {
        //   href: "https://facebook.com/groups/kdchang.life",
        //   label: "技術個人成長社群",
        //   position: "left",
        // },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Docs",
          items: [
            {
              label: L("產品專案", "Projects"),
              to: "/projects",
            },
            { label: L("熱門文章", "Blog"), to: "/blog/" },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "Facebook Group",
              href: "https://facebook.com/groups/kdchang.life",
            },
            {
              label: "Follow us on Facebook",
              href: "https://www.facebook.com/kdchang.life",
            },
            {
              label: "Follow us on Instagram",
              href: "https://www.instagram.com/kdchang.life",
            },
            {
              label: "Follow us on Threads",
              href: "https://www.threads.com/@kdchang.life",
            },
          ],
        },
        {
          title: "More",
          items: [
            { label: L("所有文章", "All posts"), to: "/blog/archive" },
            {
              label: "Contact Us",
              to: "mailto:kdchang.com@gmail.com",
            },
            {
              html: supportButton("support-btn support-btn--footer"),
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} ${L("KD Chang 張凱迪", "KD Chang")}. Built with <svg class="footer-heart" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="love"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg> by <a href="https://www.kdchang.com">KD Chang</a> in Taiwan.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
