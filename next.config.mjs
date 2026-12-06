// GITHUB_PAGES=true → xuất trang tĩnh vào ./out để đăng lên GitHub Pages
// (đường dẫn gốc /nau-an-cung-hin). Chạy bình thường/Vercel thì giữ đủ API route.
const isPages = process.env.GITHUB_PAGES === "true";
const repo = "nau-an-cung-hin";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  images: { unoptimized: true },
  ...(isPages && { output: "export", basePath: `/${repo}`, trailingSlash: true }),
};

export default nextConfig;
