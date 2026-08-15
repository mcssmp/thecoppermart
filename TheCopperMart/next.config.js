/** @type {import('next').NextConfig} */
const nextConfig = {
  /* Allow external image sources for Next.js <Image /> component */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co", // ImgBB hosted logos and banners
      },
      {
        protocol: "https",
        hostname: "cdn.discordapp.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com", // Google Profile pictures
      },
    ],
  },

  /* Enable Strict Mode for React */
  reactStrictMode: true,

  /* Optional: Experimental settings if using Next.js App Router features */
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
};

module.exports = nextConfig;