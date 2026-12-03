import type { MetadataRoute } from 'next'
import { getNoticias } from '@/lib/notion'
import { navLinks } from '@/lib/site-data'
import { siteUrl } from '@/lib/seo'

// Con `output: 'export'` hay que marcarlo estático para que se genere
// out/sitemap.xml en el build.
export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const noticias = await getNoticias()

  const paginas = navLinks.map((link) => ({
    url: `${siteUrl}${link.href === '/' ? '' : link.href}`,
  }))

  const detalles = noticias.map((item) => ({
    url: `${siteUrl}/noticias/${item.slug}`,
    lastModified: item.date ? item.date.slice(0, 10) : undefined,
  }))

  return [...paginas, ...detalles]
}
