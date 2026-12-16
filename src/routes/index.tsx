import { createFileRoute } from '@tanstack/react-router'
import { HeroMain } from '#/components/hero/HeroMain'
import { Pillars } from '#/components/sections/Pillars'
import { About } from '#/components/sections/About'
import { Promos } from '#/components/sections/Promos'
import { HOME_BANNER } from '#/content/banners'
import { Flow } from '#/components/motion/Flow'
import { ContactSection } from '#/components/contact/ContactSection'
import { PAGE_SEO } from '#/content/seo'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/')({
  head: () => seo(PAGE_SEO.home, '/'),
  component: Home,
})

function Home() {
  return (
    <main id="contenu" tabIndex={-1} className="outline-none">
      <Flow>
        <HeroMain banner={HOME_BANNER} />
        <Pillars />
        <Promos />
        <About />
      </Flow>
      <ContactSection aside="hours" />
    </main>
  )
}
