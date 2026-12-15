import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  // do not generate AGENTS.md on `next dev`
  agentRules: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
