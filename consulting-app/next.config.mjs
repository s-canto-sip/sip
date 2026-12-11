/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/consulting',
  // Cada página en su carpeta (en/index.html): GitHub Pages no sirve en.html en /consulting/en.
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
