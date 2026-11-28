import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The placeholder Intouch case study was removed; send its URLs to the
      // real Intouch project page.
      {
        source: "/case-studies/intouch",
        destination: "/work/intouch-retail-media-platform",
        permanent: true,
      },
      {
        source: "/work/intouch",
        destination: "/work/intouch-retail-media-platform",
        permanent: true,
      },
      // The placeholder Geneina case study was removed; send its URLs to the
      // Case Studies index.
      {
        source: "/case-studies/geneina",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/work/geneina",
        destination: "/case-studies",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
