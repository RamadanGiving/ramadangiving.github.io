import { MetadataRoute } from 'next';

// Required for static export
export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ramadan Giving',
    short_name: 'RG',
    description: 'For the community, by the community. A 100% volunteer-run movement across Ontario and Egypt.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FBF8F2',
    theme_color: '#06262D',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/assets/images/logo.jpg',
        sizes: '192x192',
        type: 'image/jpeg',
        purpose: 'any',
      },
      {
        src: '/assets/images/logo.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
        purpose: 'maskable',
      },
    ],
    categories: ['charity', 'nonprofit', 'community'],
  };
}

