/** @type {import('next').NextConfig} */
const nextConfig = {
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
  // Pages from the previous site. Send old links to the home page.
  async redirects() {
    return ["/about", "/changelog", "/signin", "/signup", "/reset-password"].map(
      (source) => ({ source, destination: "/", permanent: false }),
    );
  },
};

module.exports = nextConfig;
