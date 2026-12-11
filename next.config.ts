import type { NextConfig } from "next";
import blogSlugs from "./blog-redirects.json";

// Posts and pages used to be served from this domain before the blog moved to
// blog.haveaidoit.com. Google still has some of the old URLs, which now 404.
// Send each one to its new home. Regenerate blog-redirects.json from the Ghost
// Admin API if more old URLs turn up in Search Console.
const BLOG_ORIGIN = "https://blog.haveaidoit.com";

const nextConfig: NextConfig = {
  async redirects() {
    return (blogSlugs as string[]).map((slug) => ({
      source: `/${slug}`,
      destination: `${BLOG_ORIGIN}/${slug}/`,
      permanent: true,
    }));
  },
};

export default nextConfig;
