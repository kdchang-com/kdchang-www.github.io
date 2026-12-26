import * as fs from "fs";
import * as path from "path";
import type { LoadContext, Plugin } from "@docusaurus/types";

/** Writes /llms.txt at build time: a plain Markdown index of the site for AI tools. */
export default function llmsTxtPlugin({ siteConfig }: LoadContext): Plugin {
  let posts: { title: string; permalink: string; description: string; isBook: boolean }[] = [];

  return {
    name: "llms-txt",
    async allContentLoaded({ allContent }) {
      const blog = allContent["docusaurus-plugin-content-blog"]?.default as any;
      posts = (blog?.blogPosts ?? [])
        .filter((p: any) => !p.metadata.unlisted)
        .map(({ metadata: m }: any) => ({
          title: m.title,
          permalink: m.permalink,
          description: (m.description ?? "").replace(/\s+/g, " ").trim(),
          isBook: Boolean(m.frontMatter.book),
        }));
    },
    async postBuild({ outDir }) {
      const url = (p: string) => `${siteConfig.url}${p}`;
      const list = (items: typeof posts) =>
        items
          .map((p) => `- [${p.title}](${url(p.permalink)}): ${p.description}`)
          .join("\n");
      const text = `# ${siteConfig.title}

> ${siteConfig.tagline}

KD Chang（張凱迪）是軟體工程師、PM 產品專案經理與工程主管，《從零開始學 ReactJS》作者，CoderBridge、TechBridge Weekly 與 HackNTU 臺大黑客松創辦人。本站收錄閱讀筆記、產品與專案管理、職涯發展及生成式 AI 相關文章，內容以繁體中文撰寫。

## 主要頁面

- [關於 KD Chang 張凱迪](${url("/about")}): 個人簡介、經歷、學歷與聯絡方式
- [產品專案](${url("/projects")}): 打造的產品、遊戲與工具
- [人生推書店](${url("/bookstore")}): 依照煩惱推薦書籍的虛擬書店
- [所有文章](${url("/blog")}): 文章列表

## 產品、職涯與技術文章

${list(posts.filter((p) => !p.isBook))}

## 閱讀筆記

${list(posts.filter((p) => p.isBook))}
`;
      await fs.promises.writeFile(path.join(outDir, "llms.txt"), text);
    },
  };
}
