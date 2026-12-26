import * as fs from "fs";
import * as path from "path";
import type { ParseFrontMatter } from "@docusaurus/types";

const SITE_URL = "https://www.kdchang.com";
const STATIC_DIR = path.join(__dirname, "..", "static");

type Book = {
  name: string;
  author?: string;
  translator?: string;
  publisher?: string;
};

// Docusaurus reads `image`; the posts use the older `cover` field.
// Returns undefined for a missing file so the site-wide default image is used.
function resolveCover(cover: unknown): string | undefined {
  if (typeof cover !== "string") return undefined;
  const sitePath = cover.trim().replace(/^https?:\/\/www\.kdchang\.com/, "");
  if (!sitePath.startsWith("/")) return cover.trim();
  return fs.existsSync(path.join(STATIC_DIR, decodeURI(sitePath)))
    ? `${SITE_URL}${sitePath}`
    : undefined;
}

// Reading notes open with a fenced block: 《書名》, then 作者 / 譯者 / 出版社 lines.
function parseBook(content: string): Book | undefined {
  const block = content.match(/```[^\n]*\n\s*《([\s\S]*?)```/)?.[1];
  if (!block || !/^(作者|編者)[：:]/m.test(block)) return undefined;
  const name = block.split("\n")[0].trim().replace(/》\s*$/, "");
  const field = (label: string) =>
    block.match(new RegExp(`^${label}[：:][ \\t]*(\\S.*)$`, "m"))?.[1].trim();
  return {
    name,
    author: field("作者") ?? field("編者"),
    translator: field("譯者"),
    publisher: field("出版社"),
  };
}

export const parseFrontMatter: ParseFrontMatter = async (params) => {
  const result = await params.defaultParseFrontMatter(params);
  const fm = result.frontMatter;

  if (typeof fm.description === "string") {
    fm.description = fm.description.replace(/[`*]/g, "").trim();
  }

  if (path.basename(path.dirname(params.filePath)) === "blog") {
    fm.image ??= resolveCover(fm.cover);
    if (fm.image === undefined) delete fm.image;
    if (Array.isArray(fm.tags)) {
      fm.tags = [...new Set(fm.tags)];
      fm.keywords ??= (fm.tags as unknown[]).filter(
        (t) => typeof t === "string",
      );
    }
    const book = parseBook(result.content);
    if (book) fm.book = book;
  }

  return result;
};
