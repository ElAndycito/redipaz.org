/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sitio 100% estático: genera la carpeta `out/` para Cloudflare Pages.
  output: 'export',
  allowedDevOrigins: ['192.168.101.8'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    // Las imágenes de Notion pueden ser URLs externas (registros creados a
    // mano). Next valida el host remoto incluso con unoptimized: true.
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      { protocol: 'http', hostname: '**' },
    ],
  },
}

export default nextConfig
