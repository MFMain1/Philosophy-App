/**
 * one-stuff: a jar of dots that looks like ice, water or steam as the heat goes up.
 * The number of dots never changes: many looks, one stuff.
 * params: heat 0 to 10 (a slider). Outputs heat and form (0 solid, 1 liquid, 2 vapor).
 */
import { COLORS, clamp, clear, dot, readout, roundRect, text } from '../../utils/draw.js'

const FORMS = [
  { name: 'ice', color: COLORS.text },
  { name: 'water', color: COLORS.cyan },
  { name: 'steam', color: COLORS.violet },
]
const formOf = (heat) => (heat < 3.5 ? 0 : heat < 7 ? 1 : 2)
const COLS = 6
const R = 0.032 // dot radius, with the jar 1 wide and 1 tall

export default {
  defaults: { heat: 1, count: 36 },
  aspect: 1.15,

  init(p) {
    const dots = Array.from({ length: p.count }, (_, i) => {
      const home = { x: 0.32 + (i % COLS) * 0.072, y: R + 0.012 + Math.floor(i / COLS) * 0.088 }
      return { ...home, home, vx: 0, vy: 0, k: Math.random() * Math.PI * 2 }
    })
    return { dots, time: 0 }
  },

  layout(w, h) {
    const jh = h - 74
    const jw = Math.min(w - 60, jh * 1.25)
    return { x: (w - jw) / 2, y: 44, w: jw, h: jh }
  },

  step(s, dt, p) {
    const form = formOf(p.heat)
    s.time += dt
    if (form !== s.form) {
      s.form = form
      s.changed = true
      // Steam rushes up and fills the jar.
      if (form === 2) for (const d of s.dots) Object.assign(d, { vx: (Math.random() - 0.5) * 1.2, vy: 0.4 + Math.random() * 1.2 })
    }
    const kick = [0, 1.6, 2.2][form]
    for (const d of s.dots) {
      if (form === 0) {
        // Each dot is held at its place in the block and only trembles.
        const shake = 0.0015 + 0.0025 * p.heat
        d.vx += ((d.home.x + shake * Math.sin(38 * s.time + d.k) - d.x) * 90 - d.vx * 14) * dt
        d.vy += ((d.home.y + shake * Math.cos(33 * s.time + d.k * 2) - d.y) * 90 - d.vy * 14) * dt
      } else {
        d.vx += (Math.random() - 0.5) * kick * Math.sqrt(dt)
        d.vy += (Math.random() - 0.5) * kick * Math.sqrt(dt)
        if (form === 1) d.vy -= 2.4 * dt
        const top = form === 1 ? 0.5 : 0.3 + 0.07 * p.heat
        const v = Math.hypot(d.vx, d.vy)
        if (v > top) {
          d.vx *= top / v
          d.vy *= top / v
        }
      }
    }
    // Dots push apart when they touch, so the liquid fills the bottom of the jar.
    if (form > 0) {
      for (let i = 0; i < s.dots.length; i++) {
        for (let j = i + 1; j < s.dots.length; j++) {
          const a = s.dots[i]
          const b = s.dots[j]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const r = Math.hypot(dx, dy) || 1e-4
          const gap = 2.25 * R - r
          if (gap <= 0) continue
          const push = (gap * 0.5) / r
          a.x -= dx * push
          a.y -= dy * push
          b.x += dx * push
          b.y += dy * push
        }
      }
    }
    for (const d of s.dots) {
      d.x += d.vx * dt
      d.y += d.vy * dt
      if (d.x < R || d.x > 1 - R) d.vx *= -0.8
      if (d.y < R || d.y > 1 - R) d.vy *= -0.8
      d.x = clamp(d.x, R, 1 - R)
      d.y = clamp(d.y, R, 1 - R)
    }
  },

  draw(ctx, s, p, view) {
    const { w, h, layout: j } = view
    const form = FORMS[formOf(p.heat)]
    clear(ctx, w, h)
    ctx.save()
    ctx.strokeStyle = COLORS.axis
    ctx.lineWidth = 2.5
    roundRect(ctx, j.x, j.y, j.w, j.h, 14)
    ctx.stroke()
    ctx.restore()
    const r = R * j.w
    for (const d of s.dots) dot(ctx, j.x + d.x * j.w, j.y + j.h - d.y * j.h, r, form.color, 0.95)
    readout(ctx, 10, 8, [['Looks like: ', COLORS.muted], [form.name, form.color]])
    readout(ctx, w - 10, 8, [['Dots in the jar: ', COLORS.muted], [String(s.dots.length), COLORS.amber]], { align: 'right' })
    text(ctx, 'The jar is closed. Nothing goes in, nothing comes out.', w / 2, h - 14, { align: 'center', size: 11.5, color: COLORS.muted })
  },

  output: (s, p) => ({ heat: p.heat, form: formOf(p.heat) }),
}
