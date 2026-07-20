/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [],
    // Serve AVIF where the browser supports it (smaller than WebP), WebP otherwise.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // The 2022–2023 rocket was renamed from "DRACO Rocket I" → "Draco".
      { source: "/rockets/draco-rocket-i", destination: "/rockets/draco", permanent: true },
      // The 2023–2024 rocket was renamed from "DRACO Rocket II" → "Starfire".
      { source: "/rockets/draco-rocket-ii", destination: "/rockets/starfire", permanent: true },
    ];
  },
};

export default nextConfig;
