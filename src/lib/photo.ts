/** A photo imported with `?photo`: several widths of the same image. */
export type Photo = {
  /** The largest width, for browsers that ignore srcset */
  src: string
  /** Every width, e.g. "a.webp 400w, b.webp 800w, c.webp 1200w" */
  srcset: string
  /** Intrinsic size of the largest width */
  w: number
  h: number
}
