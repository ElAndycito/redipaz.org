import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/seo'

// Con `output: 'export'` hay que marcarlo estático para que se genere
// out/robots.txt en el build.
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
