import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // MDX support via @next/mdx
  pageExtensions: ["ts", "tsx", "mdx"],
  // Experimental MDX (v2)
  experimental: {
    mdxRs: true,
  },
};

const createMDXConfig = createMDX();

export default createMDXConfig(nextConfig);
