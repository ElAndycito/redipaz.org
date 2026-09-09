import { SiteNavbar } from '@/components/site-navbar'
import { SiteFooter } from '@/components/site-footer'
import { Hero } from '@/components/home/hero'
import { StatsBand } from '@/components/home/stats-band'
import { NewsSection } from '@/components/home/news-section'
import { PublicationsSection } from '@/components/home/publications-section'
import { PartnersSection } from '@/components/home/partners-section'
import { JoinCta } from '@/components/home/join-cta'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNavbar />
      <main className="flex-1">
        <Hero />
        <StatsBand />
        <NewsSection />
        <PublicationsSection />
        <PartnersSection />
        <JoinCta />
      </main>
      <SiteFooter />
    </div>
  )
}
