import type { NextConfig } from "next";

// Имя репозитория на GitHub — для правильной работы ссылок на GitHub Pages
// Если репозиторий называется иначе, поменяй значение здесь
const repoName = "converter";

const nextConfig: NextConfig = {
  // Статический экспорт — генерирует HTML/CSS/JS в папку `out`
  output: "export",
  // GitHub Pages отдаёт статику, изображения тоже должны быть статичными
  images: {
    unoptimized: true,
  },
  // GitHub Pages обслуживает сайт по адресу https://<user>.github.io/<repo>/
  // basePath нужен, чтобы все пути (CSS, JS, картинки) работали правильно
  basePath: process.env.NODE_ENV === "production" ? `/${repoName}` : "",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
