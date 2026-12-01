/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://arafat-nexus-2.vercel.app",
  generateRobotsTxt: true,
  sitemapSize: 5000,
  generateIndexSitemap: false, // Set to true for larger sites with multiple sitemaps
  exclude: ["/private/*"], // Exclude sensitive routes, adjust as needed
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/private/*"], // Adjust to exclude specific routes
      },
    ],
    additionalSitemaps: ["https://arafat-nexus-2.vercel.app/sitemap.xml"],
  },
};
