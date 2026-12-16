// `import x from './photo.webp?photo'` (see vite.config.ts): the photo in
// several widths. Same shape as Photo in src/lib/photo.ts.
// Use with <img src={x.src} srcSet={x.srcset} sizes="…">.
declare module '*?photo' {
  const photo: { src: string; srcset: string; w: number; h: number }
  export default photo
}
declare module '*?photo&wide' {
  const photo: { src: string; srcset: string; w: number; h: number }
  export default photo
}
