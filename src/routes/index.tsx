import { createFileRoute } from '@tanstack/react-router'
import { HeroMain } from '#/components/hero/HeroMain'
import { Pillars } from '#/components/sections/Pillars'
import { About } from '#/components/sections/About'
import { HOME_BANNER } from '#/content/banners'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main>
      <HeroMain banner={HOME_BANNER} />
      <Pillars />
      <About />
    </main>
  )
}
