/**
 * river: step into a moving river, wait, and step in again.
 * The water under the foot at the first step is marked; later steps show how much of it is left.
 * params: flow 0 to 5 (a slider). Outputs steps, and fresh: the percent of the water under the
 * foot at the latest step that was not there at the first one.
 */
import { COLORS, clamp, circle, clear, dot, line, readout, text } from '../../utils/draw.js'

const N = 170
const FOOT = 0.11 // radius of the foot's circle, in river widths

export default {
  defaults: { flow: 2 },
  aspect: 1.2,

  init() {
    return {
      drops: Array.from({ length: N }, (_, i) => ({ x: (i * 0.618034) % 1, y: (i + 0.5) / N, wob: Math.random() * 6.28, first: false })),
      foot: null,
      steps: 0,
      fresh: null,
      time: 0,
      ripple: 0,
    }
  },

  layout(w, h) {
    return { top: 74, bottom: h - 44, w }
  },

  step(s, dt, p) {
    s.time += dt
    s.ripple = Math.max(0, s.ripple - dt)
    for (const d of s.drops) {
      // The middle of a river runs a little faster than its edges.
      d.x += p.flow * (0.05 + 0.05 * Math.sin(Math.PI * d.y)) * dt
      if (d.x > 1) {
        d.x -= 1
        d.first = false // water that leaves is gone; what enters is new
      }
    }
  },

  under(s, view) {
    const { top, bottom, w } = view.layout
    const k = (bottom - top) / w
    return s.drops.filter((d) => Math.hypot(d.x - s.foot.x, (d.y - s.foot.y) * k) < FOOT)
  },

  draw(ctx, s, p, view) {
    const { w, h, layout: L } = view
    clear(ctx, w, h)
    ctx.save()
    ctx.fillStyle = 'rgba(122, 159, 214, 0.14)'
    ctx.fillRect(0, L.top, w, L.bottom - L.top)
    ctx.restore()
    for (const y of [L.top, L.bottom]) line(ctx, 0, y, w, y, { color: COLORS.lime, width: 4 })
    text(ctx, 'the banks stay', 10, L.bottom + 14, { size: 11.5, color: COLORS.lime })
    for (const d of s.drops) {
      const y = L.top + 8 + (L.bottom - L.top - 16) * d.y + 2 * Math.sin(2 * s.time + d.wob)
      dot(ctx, d.x * w, y, d.first ? 4.2 : 3.2, d.first ? COLORS.pink : COLORS.cyan, d.first ? 1 : 0.7)
    }
    if (s.foot) {
      const fx = s.foot.x * w
      const fy = L.top + s.foot.y * (L.bottom - L.top)
      circle(ctx, fx, fy, FOOT * w, { color: COLORS.amber, width: 2.5 })
      if (s.ripple > 0) circle(ctx, fx, fy, FOOT * w + (0.5 - s.ripple) * 50, { color: COLORS.amber, alpha: s.ripple * 2 })
      text(ctx, 'your foot', fx, fy - FOOT * w - 10, { align: 'center', size: 12, weight: 700, color: COLORS.amber })
    }
    if (!s.steps) readout(ctx, w / 2, 8, [['Tap the water to step in', COLORS.amber]], { align: 'center' })
    else if (s.steps === 1) readout(ctx, w / 2, 8, [['Step 1. ', COLORS.muted], ['This water', COLORS.pink], [' is under your foot. Wait, then step in again.', COLORS.text]], { align: 'center', size: 11.5 })
    else {
      readout(ctx, w / 2, 8, [[`Step ${s.steps}. `, COLORS.muted], ['Same river, same banks.', COLORS.lime]], { align: 'center', size: 12.5 })
      readout(ctx, w / 2, 38, [['Water under your foot that is new: ', COLORS.muted], [`${s.fresh}%`, COLORS.pink]], { align: 'center', size: 12.5 })
    }
  },

  pointerDown(s, pt, p, view) {
    const L = view.layout
    if (pt.y < L.top - 10 || pt.y > L.bottom + 10) return false
    if (!s.foot) {
      s.foot = { x: clamp(pt.x / L.w, 0.18, 0.5), y: clamp((pt.y - L.top) / (L.bottom - L.top), 0.3, 0.7) }
      this.under(s, view).forEach((d) => (d.first = true))
    } else {
      // Later steps land in the same place, whatever the thumb does.
      const here = this.under(s, view)
      s.fresh = Math.round((100 * here.filter((d) => !d.first).length) / Math.max(1, here.length))
    }
    s.steps += 1
    s.ripple = 0.5
    s.changed = true
    return true
  },

  action(s, id, p) {
    if (id === 'reset') Object.assign(s, this.init(p))
    s.changed = true
  },

  output: (s) => ({ steps: s.steps, fresh: s.steps > 1 ? s.fresh : null }),
}
