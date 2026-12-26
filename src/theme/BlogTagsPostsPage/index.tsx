import type { ReactNode } from "react";
import Head from "@docusaurus/Head";
import BlogTagsPostsPage from "@theme-original/BlogTagsPostsPage";
import type { Props } from "@theme/BlogTagsPostsPage";

// Tag pages with only a post or two repeat the posts themselves, so keep them
// out of search results. Docusaurus also drops noindex pages from the sitemap.
const MIN_POSTS_TO_INDEX = 3;

export default function BlogTagsPostsPageWrapper(props: Props): ReactNode {
  return (
    <>
      <BlogTagsPostsPage {...props} />
      {props.tag.count < MIN_POSTS_TO_INDEX && (
        <Head>
          <meta name="robots" content="noindex, follow" />
        </Head>
      )}
    </>
  );
}
