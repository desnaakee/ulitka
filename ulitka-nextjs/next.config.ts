import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  devIndicators: false,
  experimental: {
    // отключает генерацию AGENTS.md с напоминаниями об обновлении Next.js
    agentUpgrade: false,
  },
  // Для публикации на обычном хостинге (Beget и т.п.), где нет Node.js,
  // раскомментируйте строку ниже и выполните: npm run build
  // Готовая статическая версия сайта появится в папке out/ —
  // загрузите её содержимое в корень хостинга (public_html).
  // output: "export",
};

export default nextConfig;
