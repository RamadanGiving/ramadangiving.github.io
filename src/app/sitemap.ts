import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';

// Required for static export
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.ramadangiving.ca';
  
  // Static pages
  const routes = ['/impact', '/programs', '/events', '/about', '/get-involved', '/gala', '/news', '/faq', '/contact', '/zakat'];
  const staticPages: MetadataRoute.Sitemap = [
    ...routes.map((r) => ({ url: `${baseUrl}${r}/`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 })),
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/donate`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ];

  // Dynamic blog posts
  const posts = getAllPosts();
  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages];
}

