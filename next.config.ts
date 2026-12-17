import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.4.166"],
  // Price calculator sends up to 4 couch photos (shrunk in the browser) with the lead.
  experimental: { serverActions: { bodySizeLimit: "8mb" } },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.angarasteamers.com" }],
        destination: "https://angarasteamers.com/:path*",
        permanent: true,
      },
      // Old /service/... links (singular) -> /services/...
      { source: "/service/:path*", destination: "/services/:path*", permanent: true },
      { source: "/service", destination: "/services/upholstery", permanent: true },
      { source: "/services", destination: "/services/upholstery", permanent: true },
      // City pages outside the service area (Los Angeles County only)
      { source: "/locations/riverside", destination: "/locations", permanent: true },
      { source: "/locations/rancho-cucamonga", destination: "/locations", permanent: true },
      // Orange County city pages: hidden for now (Vlad, Dec 16, 2026), dedicated OC pages
      // come later. Temporary redirects, so Google keeps the URLs for when they return.
      { source: "/locations/orange-county-coastal", destination: "/locations", permanent: false },
      { source: "/locations/north-oc", destination: "/locations", permanent: false },
      { source: "/locations/south-oc", destination: "/locations", permanent: false },
      { source: "/locations/surf-beach-cities", destination: "/locations", permanent: false },
      { source: "/locations/huntington-beach", destination: "/locations", permanent: false },
      { source: "/locations/anaheim", destination: "/locations", permanent: false },
      { source: "/locations/irvine-central-oc", destination: "/locations", permanent: false },
      { source: "/locations/westminster", destination: "/locations", permanent: false },
      { source: "/locations/buena-park", destination: "/locations", permanent: false },
      // A job first published under Chatsworth, now filed under Sylmar with a new slug
      // (Search Console 404, Nov 30, 2026): same job, so send the old URL to it
      {
        source: "/projects/chatsworth/gray-sectional-cleaning-chatsworth-nov-2026",
        destination: "/projects/sylmar/gray-sectional-cleaning-sylmar-nov-2026",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        port: "",
        pathname: "/**", // Allows all paths from this hostname
      },
      {
        protocol: "https", // Since your error shows http://cms.angaracleaning.com
        hostname: "cms.angaracleaning.com",
        port: "",
        pathname: "/uploads/**",
        // pathname: "/**"
      },
    ],
  },
};

export default nextConfig;
