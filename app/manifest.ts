import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'JL Automotive - Gestão e Orçamentos',
    short_name: 'JL Automotive',
    description: 'Sistema profissional de orçamentos, financeiro, clientes e agenda para a oficina JL Automotive.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#00FF7F',
    icons: [
      {
        src: '/icon-192.jpg',
        sizes: '192x192',
        type: 'image/jpeg',
        purpose: 'maskable',
      },
      {
        src: '/icon-512.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
        purpose: 'any',
      },
    ],
  };
}
