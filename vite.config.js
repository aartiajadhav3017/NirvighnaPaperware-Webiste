import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { business } from "./src/data/business.js";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const host = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
  const site = new URL(
    env.VITE_SITE_URL || (host ? "https://" + host : "http://localhost:5173"),
  ).origin;
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    url: site,
    address: business.address,
    telephone: business.phones,
    image: site + "/images/products/assortment.webp",
  };
  return {
    plugins: [
      react(),
      tailwind(),
      {
        name: "business-seo",
        transformIndexHtml(html) {
          return {
            html: html.replaceAll("__SITE__", site),
            tags: [
              {
                tag: "script",
                attrs: { type: "application/ld+json" },
                children: JSON.stringify(schema),
                injectTo: "head",
              },
            ],
          };
        },
        generateBundle() {
          const urls = [
            "/",
            "/about",
            "/products",
            "/orders",
            "/contact",
            "/quote",
          ]
            .map((path) => "<url><loc>" + site + path + "</loc></url>")
            .join("");
          this.emitFile({
            type: "asset",
            fileName: "sitemap.xml",
            source:
              '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
              urls +
              "</urlset>",
          });
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source:
              "User-agent: *\nAllow: /\nSitemap: " + site + "/sitemap.xml\n",
          });
        },
      },
    ],
  };
});
