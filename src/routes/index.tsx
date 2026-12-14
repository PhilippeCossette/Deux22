import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '#/components/hero/Hero'
import { Pillars } from '#/components/sections/Pillars'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main>
      <Hero />
      <Pillars />
    </main>
  )
}
