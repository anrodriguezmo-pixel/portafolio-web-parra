import type { NextConfig } from "next";

// Set by the GitHub Actions workflow when building for GitHub Pages, so
// that local `npm run dev` / `npm run build` keep working at the root path.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = "portafolio-web-parra";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: isGithubPages ? `/${repoName}` : undefined,
  assetPrefix: isGithubPages ? `/${repoName}/` : undefined,
};

export default nextConfig;
