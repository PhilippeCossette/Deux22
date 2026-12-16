import { createFileRoute } from '@tanstack/react-router'
import { HeroMain } from '#/components/hero/HeroMain'
import { Pillars } from '#/components/sections/Pillars'
import { About } from '#/components/sections/About'
import { HOME_BANNER } from '#/content/banners'
import { Flow } from '#/components/motion/Flow'
import { ContactSection } from '#/components/contact/ContactSection'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main>
      <Flow>
        <HeroMain banner={HOME_BANNER} />
        <Pillars />
        <About />
      </Flow>
      <ContactSection aside="hours" />
    </main>
  )
}
