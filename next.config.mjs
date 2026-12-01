/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "jonakcom.vercel.app" },
      { protocol: "https", hostname: "leaves-shoes-dashboard.vercel.app" },
      { protocol: "https", hostname: "pro.realbizerp.online" },
      { protocol: "https", hostname: "frontend-ceremisx.vercel.app" },
      { protocol: "https", hostname: "inforisen.vercel.app" },
    ],
  },
};

export default nextConfig;
