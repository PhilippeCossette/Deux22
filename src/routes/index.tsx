import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '#/components/hero/Hero'
import { Pillars } from '#/components/sections/Pillars'
import { About } from '#/components/sections/About'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main>
      <Hero />
      <Pillars />
      <About />
    </main>
  )
}
