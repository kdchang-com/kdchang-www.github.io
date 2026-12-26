import { visit } from "unist-util-visit";

/**
 * - The post title is already the page's <h1>, so demote body headings by one
 *   level when the Markdown uses `#`. This also puts them in the table of contents.
 * - Fill in empty image alt text from the post title.
 */
export default function remarkSeo() {
  return (tree: any, file: any) => {
    const headings: any[] = [];
    visit(tree, "heading", (node: any) => {
      headings.push(node);
    });
    if (headings.some((h) => h.depth === 1)) {
      headings.forEach((h) => {
        h.depth = Math.min(h.depth + 1, 6);
      });
    }

    const title = file.data?.frontMatter?.title;
    if (!title) return;
    const subject = String(title).split(/\s*[|｜]\s*/)[0].trim();
    let index = 0;
    visit(tree, "image", (node: any) => {
      index += 1;
      if (node.alt) return;
      // Reading notes: `<slug>-1` is the book cover, `<slug>-2` a quote card.
      if (/^《/.test(subject) && /-1\.\w+$/.test(node.url)) {
        node.alt = `${subject}書籍封面`;
      } else if (/^《/.test(subject) && /-2\.\w+$/.test(node.url)) {
        node.alt = `${subject}金句圖卡`;
      } else {
        node.alt = `${subject} 圖 ${index}`;
      }
    });
  };
}
