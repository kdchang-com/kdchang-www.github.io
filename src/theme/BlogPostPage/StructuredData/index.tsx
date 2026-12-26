import type { ReactNode } from "react";
import Head from "@docusaurus/Head";
import {
  useBlogPost,
  useBlogPostStructuredData,
} from "@docusaurus/plugin-content-blog/client";
import { useIsEnglish } from "@site/src/i18n";
import { PERSON_ID, SITE_URL, person } from "@site/seo/siteSchema";

type Book = {
  name: string;
  author?: string;
  translator?: string;
  publisher?: string;
};

export default function BlogPostStructuredData(): ReactNode {
  const { "@context": context, ...post } =
    useBlogPostStructuredData() as Record<string, any>;
  const { frontMatter } = useBlogPost();
  // /en/blog repeats the Chinese page, which carries the structured data.
  const isEnglish = useIsEnglish();
  const book = (frontMatter as { book?: Book }).book;

  const updated = (frontMatter as { last_update?: { date?: string | Date } })
    .last_update?.date;

  const graph = [
    {
      ...post,
      ...(updated && { dateModified: new Date(updated).toISOString() }),
      inLanguage: "zh-TW",
      author: person,
      publisher: { "@id": PERSON_ID },
      ...(book && {
        about: {
          "@type": "Book",
          name: book.name,
          ...(book.author && {
            author: { "@type": "Person", name: book.author },
          }),
          ...(book.translator && {
            translator: { "@type": "Person", name: book.translator },
          }),
          ...(book.publisher && {
            publisher: { "@type": "Organization", name: book.publisher },
          }),
        },
      }),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "首頁", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "文章", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.headline },
      ],
    },
  ];

  if (isEnglish) return null;

  return (
    <Head>
      <script type="application/ld+json">
        {JSON.stringify({ "@context": context, "@graph": graph })}
      </script>
    </Head>
  );
}
