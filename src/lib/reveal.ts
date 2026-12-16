/**
 * Lightweight "fade in when scrolled to" for long lists: one shared
 * IntersectionObserver sets `data-shown` on the element once, and CSS does
 * the animation (see the `data-shown:` classes where it's used). Much
 * cheaper than a motion component per row.
 *
 * Usage: <li ref={reveal} className="opacity-0 data-shown:opacity-100 …">
 */
let observer: IntersectionObserver | null = null

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.setAttribute('data-shown', '')
        observer?.unobserve(e.target)
      }
    },
    { threshold: 0.6 },
  )
  return observer
}

export function reveal(el: Element | null) {
  if (!el) return
  const io = getObserver()
  io.observe(el)
  return () => io.unobserve(el)
}
