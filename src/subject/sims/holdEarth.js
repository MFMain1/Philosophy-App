/**
 * hold-earth: what keeps the Earth in its place?
 * On a stack: the Earth rests on a support, which needs a support, and so on ("add" button).
 * In the middle: no support at all ("free" button, or center: true from the start). Drag the Earth
 * in a round sky and compare the distances.
 * Outputs supports, and offset (whole steps from the center, 0 when it is exactly there).
 */
import { COLORS, clamp, circle, clear, dot, line, readout, roundRect, text } from '../../utils/draw.js'

const LAYERS = [COLORS.cyan, COLORS.lime, COLORS.violet, COLORS.pink]
const MAX = 12
const STEP = 10 // the center is reached in whole steps, tenths of the sky's radius

function earth(ctx, x, y, r, active = false) {
  if (active) dot(ctx, x, y, r + 8, COLORS.amber, 0.2)
  dot(ctx, x, y, r, COLORS.amber)
  circle(ctx, x, y, r, { color: COLORS.bg, width: 1.5 })
  text(ctx, 'Earth', x, y + 0.5, { align: 'center', size: Math.max(10, r * 0.55), weight: 700, color: COLORS.bg })
}

export default {
  defaults: { center: false, start: [0, 0], supports: 1 },
  aspect: 1.05,

  init(p) {
    return { supports: p.supports, center: p.center, pos: [...p.start], drag: false }
  },

  layout(w, h) {
    return { cx: w / 2, cy: (h + 26) / 2, R: Math.min(w, h - 50) / 2 - 8 }
  },

  offset: (s) => Math.round(Math.hypot(...s.pos) * STEP),

  draw(ctx, s, p, view) {
    const { w, h, layout: L } = view
    clear(ctx, w, h)
    if (s.center) this.drawCenter(ctx, s, L, w)
    else this.drawStack(ctx, s, w, h)
  },

  drawStack(ctx, s, w, h) {
    const r = 24
    const top = 42
    const bottom = h - 46
    const lh = Math.min(40, (bottom - top - 2 * r) / s.supports)
    earth(ctx, w / 2, top + r, r)
    for (let i = 0; i < s.supports; i++) {
      const y = top + 2 * r + i * lh
      const half = Math.min(w / 2 - 16, 74 + i * 9)
      ctx.save()
      ctx.globalAlpha = 0.85
      ctx.fillStyle = LAYERS[i % LAYERS.length]
      roundRect(ctx, w / 2 - half, y + 1, half * 2, lh - 2, 5)
      ctx.fill()
      ctx.restore()
      if (lh > 13) text(ctx, i === 0 ? 'water' : `support ${i + 1}`, w / 2, y + lh / 2 + 0.5, { align: 'center', size: Math.min(13, lh - 3), weight: 700, color: COLORS.bg })
    }
    const y = top + 2 * r + s.supports * lh
    line(ctx, 24, y + 5, w - 24, y + 5, { color: COLORS.axis, dash: [5, 5] })
    text(ctx, s.supports < MAX ? (s.supports === 1 ? 'What holds up the water?' : `What holds up support ${s.supports}?`) : 'The question is the same after 12 supports.', w / 2, y + 23, { align: 'center', size: 14, weight: 700, color: COLORS.pink })
    readout(ctx, 10, 8, [['Supports: ', COLORS.muted], [String(s.supports), COLORS.text]])
    readout(ctx, w - 10, 8, [['Still unsupported: ', COLORS.muted], ['1', COLORS.pink]], { align: 'right' })
  },

  drawCenter(ctx, s, L, w) {
    const [px, py] = s.pos
    const x = L.cx + px * L.R
    const y = L.cy + py * L.R
    const off = this.offset(s)
    circle(ctx, L.cx, L.cy, L.R, { color: COLORS.axis, width: 2.5 })
    // The two ends of the line through the Earth and the center: the nearest and the farthest edge.
    const d = Math.hypot(px, py)
    const base = off === 0 ? 0 : Math.atan2(py, px)
    for (let k = 0; k < 8; k++) {
      const a = base + (k * Math.PI) / 4
      const ux = Math.cos(a)
      const uy = Math.sin(a)
      const b = px * ux + py * uy
      const t = -b + Math.sqrt(Math.max(0, b * b + 1 - d * d)) // distance to the edge, in radii
      const color = off === 0 ? COLORS.lime : k === 0 ? COLORS.pink : k === 4 ? COLORS.cyan : COLORS.faint
      line(ctx, x, y, x + ux * t * L.R, y + uy * t * L.R, { color, width: k % 4 === 0 || off === 0 ? 2.5 : 1.2, alpha: k % 4 === 0 || off === 0 ? 1 : 0.6 })
      if (off > 0 && k % 4 === 0 && t > 0.3) text(ctx, k === 0 ? 'nearer' : 'farther', x + ux * t * L.R * 0.6 - uy * 32, y + uy * t * L.R * 0.6 + ux * 18, { align: 'center', size: 12, weight: 700, color })
    }
    circle(ctx, L.cx, L.cy, 4, { color: COLORS.muted })
    earth(ctx, x, y, 22, s.drag)
    readout(ctx, w / 2, 8, off === 0 ? [['The same every way: no reason to go one way', COLORS.lime]] : [['One side is nearer: ', COLORS.muted], ['now the sides differ', COLORS.pink]], { align: 'center' })
  },

  pointerDown(s, pt, p, view) {
    if (!s.center) return false
    s.drag = true
    this.pointerMove(s, pt, p, view)
    return true
  },

  pointerMove(s, pt, p, view) {
    if (!s.drag) return
    const L = view.layout
    let x = (pt.x - L.cx) / L.R
    let y = (pt.y - L.cy) / L.R
    const d = Math.hypot(x, y)
    if (d < 0.07) x = y = 0 // thumbs do not have to land on the exact center
    const k = d > 0.8 ? 0.8 / d : 1
    s.pos = [x * k, y * k]
    s.changed = true
  },

  pointerUp(s) {
    s.drag = false
    s.changed = true
  },

  action(s, id, p) {
    if (id === 'add') {
      // Coming back from the middle shows the stack as it was; the next tap adds to it.
      if (s.center) s.center = false
      else s.supports = clamp(s.supports + 1, 1, MAX)
    }
    if (id === 'free') Object.assign(s, { center: true, pos: [...p.start] })
    if (id === 'reset') Object.assign(s, this.init(p))
    s.changed = true
  },

  output(s) {
    return { supports: s.supports, offset: this.offset(s) }
  },
}
