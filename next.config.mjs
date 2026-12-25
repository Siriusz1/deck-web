// Projeto do Supabase que guarda as imagens (o mesmo SUPABASE_URL da API).
const supabaseUrl = new URL(
  process.env.SUPABASE_URL || 'https://sopnaeuyucbhwyimmrpn.supabase.co',
)

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Em dev as imagens podem vir da API local (STORAGE_DRIVER=local), que o
    // otimizador do Next bloqueia por ser um host não listado/IP privado.
    unoptimized: process.env.NODE_ENV === 'development',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: supabaseUrl.hostname,
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
}

export default nextConfig
