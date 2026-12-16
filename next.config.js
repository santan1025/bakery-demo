/** @type {import('next').NextConfig} */
// BASE_PATH is set only when hosting under a sub-folder (e.g. GitHub Pages: /bakery-demo).
const basePath = process.env.BASE_PATH || '';
module.exports = { output: 'export', trailingSlash: true, images: { unoptimized: true }, basePath, env: { NEXT_PUBLIC_BASE_PATH: basePath } };
