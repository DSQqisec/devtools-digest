/**
 * MDX serialization helper.
 * Compiles raw MDX content to the format expected by next-mdx-remote.
 */
import { serialize } from "next-mdx-remote/serialize";

export type { MDXRemoteSerializeResult } from "next-mdx-remote";

/**
 * Serialize MDX content for client-side rendering via MDXRemote.
 */
export async function serializeMdx(content: string) {
  return serialize(content, {
    parseFrontmatter: true,
    mdxOptions: {
      remarkPlugins: [],
      rehypePlugins: [],
    },
  });
}
