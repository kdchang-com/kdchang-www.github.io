import { visit } from "unist-util-visit";

const el = (tagName: string, className: string, children: any[]) => ({
  type: "element",
  tagName,
  properties: { className: [className] },
  children,
});
const text = (value: string) => ({ type: "text", value });

function bookInfoCard(value: string) {
  const lines = value.split("\n").map((l) => l.trim()).filter(Boolean);
  return {
    type: "bookInfo",
    data: {
      hName: "div",
      hProperties: { className: ["bookInfo"] },
      hChildren: lines.map((line, i) => {
        if (i === 0) return el("div", "bookInfo__title", [text(line)]);
        const [, label, rest] = line.match(/^([^：:]{1,8}[：:])\s*(.*)$/) ?? [];
        return el(
          "div",
          "bookInfo__row",
          label
            ? [el("span", "bookInfo__label", [text(label)]), text(rest)]
            : [text(line)],
        );
      }),
    },
  };
}

/**
 * - The post title is already the page's <h1>, so demote body headings by one
 *   level when the Markdown uses `#`. This also puts them in the table of contents.
 * - Fill in empty image alt text from the post title.
 * - The posts use `backticks` to stress Chinese phrases: output <mark>, not <code>.
 * - Show the book details block (《書名》, 作者, 譯者...) as a card, not as code.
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

    visit(tree, "inlineCode", (node: any) => {
      if (/\p{Script=Han}/u.test(node.value)) {
        node.data = { ...node.data, hName: "mark" };
      }
    });

    visit(tree, "code", (node: any, index, parent: any) => {
      if (/^\s*《/.test(node.value) && /^(作者|編者)[：:]/m.test(node.value)) {
        parent.children[index!] = bookInfoCard(node.value);
      }
    });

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
