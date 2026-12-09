const withMDX = require("@next/mdx")();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure `pageExtensions` to include MDX files
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
  async headers() {
    return [{
      source: "/.well-known/apple-app-site-association",
      headers: [{ key: "Content-Type", value: "application/json" }],
    }];
  },
  async rewrites() {
    return [
      { source: "/osca/song", destination: "/osca/song.html" },
      { source: "/osca/playlist", destination: "/osca/playlist.html" },
    ];
  },
};

module.exports = withMDX(nextConfig);
