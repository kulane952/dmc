// Bog static ah: GitHub Pages (kulane952.github.io/dmc → NEXT_PUBLIC_BASE_PATH=/dmc).
// Domain rasmi ah marka la helo: NEXT_PUBLIC_BASE_PATH ka saar (ama '' dhig).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default {
  output: 'export',
  basePath,
  trailingSlash: true, // /privacy/ → privacy/index.html (GitHub Pages)
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
};
