/** @type {import('next').NextConfig} */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig = {
  env: {
    /** Совпадает с trailingSlash: canonical и sitemap в коде используют тот же формат URL */
    NEXT_PUBLIC_TRAILING_SLASH: isStaticExport ? "1" : "0",
  },
  // Папки `about/index.html` удобнее для бесплатного shared-хостинга, чем `about.html`
  trailingSlash: isStaticExport,
  output: isStaticExport ? "export" : undefined,
  eslint: { ignoreDuringBuilds: true },
  images: {
    unoptimized: isStaticExport,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "resizer.mail.ru",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
