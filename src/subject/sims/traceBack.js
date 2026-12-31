/**
 * trace-back: drag back in time and see what a loaf of bread came from. The same grains take a new
 * shape at every stage, until the last stop, which is nothing at all.
 * Outputs stage (0 is now, the last one is nothing).
 */
import { COLORS, clamp, clear, dot, handle, line, readout, text } from '../../utils/draw.js'

const N = 48
const STAGES = ['bread', 'dough', 'flour', 'grain', 'soil, rain and air', 'nothing']
const COLOR = [COLORS.amber, COLORS.text, COLORS.text, COLORS.amber, COLORS.lime, COLORS.faint]

/** Where grain i sits at a stage, in a box from -1 to 1 (y up). */
function place(stage, i) {
  const a = i * 2.39996 // golden angle: an even spread
  const r = Math.sqrt((i + 0.5) / N)
  if (stage === 0) {
    // A loaf: flat below, rounded on top.
    const x = (i % 12) - 5.5
    const row = Math.floor(i / 12)
    return [x * 0.115, (row - 1.5) * 0.13 - row * 0.0035 * x * x]
  }
  if (stage === 1) return [0.42 * r * Math.cos(a), 0.42 * r * Math.sin(a)]
  if (stage === 2) {
    const row = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2)
    const k = i - (row * (row + 1)) / 2
    return [(k - row / 2) * 0.14, 0.45 - row * 0.105]
  }
  if (stage === 3) {
    // An ear of grain: a stalk, then rows of four kernels that open upward.
    if (i < 16) return [0.012 * Math.sin(i), -0.64 + i * 0.044]
    const outer = (i >> 1) % 2
    const row = Math.floor((i - 16) / 4)
    return [(i % 2 ? 1 : -1) * (outer ? 0.115 : 0.045) * (1 - row * 0.06), 0.06 + row * 0.082 + (outer ? 0.05 : 0)]
  }
  if (i < 26) return [((i % 13) - 6) * 0.14, -0.5 - 0.13 * Math.floor(i / 13)]
  return [0.85 * Math.sin(i * 7.3), 0.62 * Math.cos(i * 4.1) * 0.8 + 0.08]
}

export default {
  defaults: {},
  aspect: 1.1,

  init: () => ({ t: 0, drag: false }),

  layout(w, h) {
    return { x0: 34, x1: w - 34, y: h - 46, cx: w / 2, cy: 42 + (h - 130) / 2, r: Math.min(w / 2 - 20, (h - 130) / 1.45) }
  },

  stage: (s) => Math.round(s.t),
  xOf: (t, L) => L.x1 - (t / (STAGES.length - 1)) * (L.x1 - L.x0),

  draw(ctx, s, p, view) {
    const { w, h, layout: L } = view
    clear(ctx, w, h)
    const last = STAGES.length - 1
    const stage = this.stage(s)
    const from = Math.min(Math.floor(s.t), last - 1)
    const mix = clamp((s.t - from) * 1.6 - 0.3, 0, 1)
    const gone = from === last - 1 ? mix : 0
    for (let i = 0; i < N; i++) {
      const [ax, ay] = place(from, i)
      const [bx, by] = gone ? [ax, ay] : place(Math.min(from + 1, last - 1), i)
      const k = from === last - 1 ? 0 : mix
      dot(ctx, L.cx + (ax + (bx - ax) * k) * L.r, L.cy - (ay + (by - ay) * k) * L.r, 5.5, COLOR[gone ? last - 1 : k > 0.5 ? from + 1 : from], 1 - gone)
    }
    if (stage === last) {
      text(ctx, 'Nothing here.', L.cx, L.cy - 24, { align: 'center', size: 17, weight: 700, color: COLORS.text })
      text(ctx, 'No stuff to make anything from.', L.cx, L.cy + 4, { align: 'center', size: 13, color: COLORS.muted })
      text(ctx, 'No reason to begin now and not later.', L.cx, L.cy + 25, { align: 'center', size: 13, color: COLORS.muted })
    }
    line(ctx, L.x0, L.y, L.x1, L.y, { color: COLORS.axis, width: 2 })
    STAGES.forEach((_, i) => dot(ctx, this.xOf(i, L), L.y, 4.5, i === last ? COLORS.pink : COLORS.muted))
    handle(ctx, this.xOf(s.t, L), L.y, COLORS.amber, s.drag)
    text(ctx, 'before', L.x0 - 14, h - 18, { size: 12, color: COLORS.muted })
    text(ctx, 'now', L.x1 + 14, h - 18, { align: 'right', size: 12, color: COLORS.muted })
    if (stage === 0) readout(ctx, w / 2, 8, [['Here is ', COLORS.muted], ['bread', COLORS.amber], ['. Drag back in time.', COLORS.muted]], { align: 'center' })
    else if (stage < last) readout(ctx, w / 2, 8, [[STAGES[stage - 1], COLORS.text], [' came from ', COLORS.muted], [STAGES[stage], COLORS.amber]], { align: 'center' })
    else readout(ctx, w / 2, 8, [['Suppose we go back to ', COLORS.muted], ['nothing', COLORS.pink]], { align: 'center' })
  },

  pointerDown(s, pt, p, view) {
    s.drag = true
    this.pointerMove(s, pt, p, view)
    return true
  },

  pointerMove(s, pt, p, view) {
    if (!s.drag) return
    const L = view.layout
    s.t = clamp((L.x1 - pt.x) / (L.x1 - L.x0), 0, 1) * (STAGES.length - 1)
    s.changed = true
  },

  pointerUp(s) {
    s.drag = false
    s.t = Math.round(s.t)
    s.changed = true
  },

  action(s, id, p) {
    if (id === 'back') s.t = Math.min(STAGES.length - 1, Math.round(s.t) + 1)
    if (id === 'reset') Object.assign(s, this.init(p))
    s.changed = true
  },

  output(s) {
    return { stage: this.stage(s) }
  },
}
