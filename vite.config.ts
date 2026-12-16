import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { nitro } from 'nitro/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  // Nitro builds the server output. On Vercel it picks the Vercel preset by
  // itself (writes .vercel/output); locally it builds a Node server in .output.
  plugins: [
    devtools(),
    tailwindcss(),
    // `import x from './photo.webp?photo'` gives { src, srcset, w, h }: the
    // photo in 400, 800 and 1200 px wide, so phones download a smaller one.
    // `?photo&wide` makes 800, 1200 and 2048 px (full-width photos). See src/lib/photo.ts.
    imagetools({
      defaultDirectives: (url) => {
        if (!url.searchParams.has('photo')) return new URLSearchParams()
        return new URLSearchParams({
          w: url.searchParams.has('wide') ? '800;1200;2048' : '400;800;1200',
          withoutEnlargement: 'true',
          format: 'webp',
          quality: '80',
          as: 'img',
        })
      },
    }),
    tanstackStart(),
    nitro(),
    viteReact(),
  ],
})

export default config
