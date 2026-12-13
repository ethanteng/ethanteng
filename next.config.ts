import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The resume PDF reads its Inter font files from disk at request time.
  outputFileTracingIncludes: {
    "/api/generate-resume": ["./assets/fonts/**"],
  },
};

export default nextConfig;
