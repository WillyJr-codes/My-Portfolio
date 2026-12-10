import path from "path";

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Make /resume.pdf download (with a readable filename) even when opened directly.
  async headers() {
    return [
      {
        source: "/resume.pdf",
        headers: [
          { key: "Content-Disposition", value: 'attachment; filename="Mohammed-Walid-Resume.pdf"' },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
    ];
  },
};

export default nextConfig;
