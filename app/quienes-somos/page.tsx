import { SiteNavbar } from '@/components/site-navbar'
import { SiteFooter } from '@/components/site-footer'
import { AboutIntro } from '@/components/about/about-intro'
import { MissionVision } from '@/components/about/mission-vision'
import { HistoryTimeline } from '@/components/about/history-timeline'
import { ObjectivesSection } from '@/components/about/objectives-section'
import { PartnersSection } from '@/components/home/partners-section'

export const metadata = {
  title: 'Quiénes Somos — REDIPAZ',
  description:
    'Conoce la misión, la visión, la historia y los objetivos de la Red Interuniversitaria por la Paz, y las universidades aliadas que la integran.',
}

export default function QuienesSomosPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNavbar />
      <main className="flex-1">
        <AboutIntro />
        <MissionVision />
        <HistoryTimeline />
        <ObjectivesSection />
        <PartnersSection />
      </main>
      <SiteFooter />
    </div>
  )
}
