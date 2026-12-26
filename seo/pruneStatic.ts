import * as fs from "fs";
import * as path from "path";
import type { LoadContext, Plugin } from "@docusaurus/types";

/**
 * Docusaurus copies `static/` into every locale's output. Pages always refer to
 * those files from the site root, so remove the duplicates under /en.
 */
export default function pruneStaticPlugin({ siteDir }: LoadContext): Plugin {
  return {
    name: "prune-static",
    async postBuild({ outDir }) {
      const staticDir = path.join(siteDir, "static");
      const entries = await fs.promises.readdir(staticDir, {
        recursive: true,
        withFileTypes: true,
      });
      // Files only: static/blog must not take the generated /en/blog with it.
      for (const entry of entries.filter((e) => e.isFile())) {
        const file = path.join(entry.parentPath, entry.name);
        await fs.promises.rm(path.join(outDir, path.relative(staticDir, file)), {
          force: true,
        });
      }
    },
  };
}
