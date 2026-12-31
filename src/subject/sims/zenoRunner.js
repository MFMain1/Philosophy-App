/**
 * zeno-runner: a race cut in half, then what is left cut in half, and so on.
 * "half" walks half of what is left; "run" runs the whole way at one steady speed, passing every
 * halfway mark. The lower track shows what is left, blown up to full width: it always looks the same.
 * params: length (meters). Outputs cuts, left (meters still to go) and arrived (1 or 0).
 */
import { COLORS, clamp, clear, dot, line, readout, text } from '../../utils/draw.js'

const HUES = [COLORS.cyan, COLORS.amber, COLORS.lime, COLORS.violet, COLORS.pink]
const MAX = 10
const RUN_SECONDS = 3

const frac = (n) => `1/${2 ** n}`
const meters = (v) => (v >= 1 || v === 0 ? `${Math.round(v)} m` : `${Math.round(v * 100) < 10 ? Math.round(v * 1000) / 10 : Math.round(v * 100)} cm`)

function runner(ctx, x, y, color, stride) {
  const s = Math.sin(stride) * 5
  dot(ctx, x, y - 27, 4.5, color)
  line(ctx, x, y - 22, x, y - 11, { color, width: 3 })
  line(ctx, x, y - 11, x + s + 2, y, { color, width: 3 })
  line(ctx, x, y - 11, x - s - 2, y, { color, width: 3 })
  line(ctx, x, y - 19, x - s, y - 13, { color, width: 2.5 })
  line(ctx, x, y - 19, x + s, y - 13, { color, width: 2.5 })
}

export default {
  defaults: { length: 32 },
  aspect: 1.1,

  init: () => ({ cuts: 0, x: 0, running: false, stride: 0, arrived: false }),

  layout(w, h) {
    return { x0: 22, x1: w - 26, y1: 42 + (h - 42) * 0.32, y2: h - 50 }
  },

  step(s, dt) {
    const goal = s.running ? 1 : 1 - 0.5 ** s.cuts
    if (s.x >= goal) return
    s.stride += dt * 14
    // A run keeps one speed; a single half always takes the same short moment to watch.
    s.x = Math.min(goal, s.x + (s.running ? dt / RUN_SECONDS : (0.5 ** s.cuts * dt) / 0.45))
    if (s.running && s.x >= 1) {
      s.arrived = true
      s.running = false
      s.cuts = Infinity
    }
    s.changed = true
  },

  draw(ctx, s, p, view) {
    const { w, h, layout: L } = view
    clear(ctx, w, h)
    const X = (v) => L.x0 + v * (L.x1 - L.x0)
    const flag = (x, y) => {
      line(ctx, x, y, x, y - 34, { color: COLORS.pink, width: 2.5 })
      ctx.fillStyle = COLORS.pink
      ctx.fillRect(x, y - 34, 13, 9)
    }
    const passed = s.running || s.arrived ? Math.floor(-Math.log2(Math.max(1 - s.x, 2 ** -40))) : s.cuts
    // The whole track, with one color for each half.
    line(ctx, X(0), L.y1, X(1), L.y1, { color: COLORS.axis, width: 2 })
    for (let n = 0; n < Math.min(passed + 1, MAX + 1); n++) {
      const a = 1 - 0.5 ** n
      const b = Math.min(s.x, 1 - 0.5 ** (n + 1))
      if (b > a) line(ctx, X(a), L.y1, X(b), L.y1, { color: HUES[n % HUES.length], width: 6 })
      if (n < passed && n < 4) text(ctx, frac(n + 1), X((a + 1 - 0.5 ** (n + 1)) / 2), L.y1 + 17, { align: 'center', size: n < 3 ? 13 : 10, weight: 700, color: HUES[n % HUES.length] })
    }
    flag(X(1), L.y1)
    runner(ctx, X(s.x), L.y1 - 4, COLORS.text, s.stride)

    if (s.arrived) {
      readout(ctx, 10, 8, [['Arrived. ', COLORS.lime], ['Halfway marks passed: ', COLORS.muted], ['every one', COLORS.lime]])
      text(ctx, 'Each half took half as long as the one before,', w / 2, L.y2 - 40, { align: 'center', size: 13, color: COLORS.text })
      text(ctx, 'so all the halves together took one run.', w / 2, L.y2 - 20, { align: 'center', size: 13, color: COLORS.text })
      return
    }
    if (s.running) {
      readout(ctx, 10, 8, [['One steady run. ', COLORS.muted], ['Halfway marks passed: ', COLORS.muted], [String(passed), COLORS.lime]])
      return
    }
    readout(ctx, 10, 8, [['Halves walked: ', COLORS.muted], [String(s.cuts), COLORS.text]])
    readout(ctx, w - 10, 8, [['Left: ', COLORS.muted], [meters(p.length * 0.5 ** s.cuts), COLORS.pink], [s.cuts ? ` (${frac(s.cuts)})` : '', COLORS.muted]], { align: 'right' })
    // What is left, blown up to the full width.
    line(ctx, X(1 - 0.5 ** s.cuts), L.y1 + 26, X(0), L.y2 - 40, { color: COLORS.faint, dash: [4, 5] })
    line(ctx, X(1), L.y1 + 26, X(1), L.y2 - 40, { color: COLORS.faint, dash: [4, 5] })
    line(ctx, X(0), L.y2, X(1), L.y2, { color: COLORS.axis, width: 2 })
    line(ctx, X(0), L.y2, X(0.5), L.y2, { color: HUES[s.cuts % HUES.length], width: 3, alpha: 0.6 })
    line(ctx, X(0.5), L.y2 - 6, X(0.5), L.y2 + 6, { color: COLORS.text, width: 2 })
    flag(X(1), L.y2)
    runner(ctx, X(0), L.y2 - 4, COLORS.text, 0.9)
    text(ctx, 'halfway again', X(0.5), L.y2 - 16, { align: 'center', size: 12, weight: 700, color: HUES[s.cuts % HUES.length] })
    text(ctx, s.cuts ? `What is left, blown up ${2 ** s.cuts} times` : 'The whole track', X(0.5), L.y2 + 24, { align: 'center', size: 12.5, color: COLORS.muted })
  },

  action(s, id, p) {
    if (id === 'half') {
      if (s.arrived || s.running) Object.assign(s, this.init(p))
      s.x = 1 - 0.5 ** s.cuts
      s.cuts = clamp(s.cuts + 1, 0, MAX)
    }
    if (id === 'run') Object.assign(s, this.init(p), { running: true })
    if (id === 'reset') Object.assign(s, this.init(p))
    s.changed = true
  },

  output(s, p) {
    return { cuts: s.arrived ? null : s.cuts, left: s.running ? null : s.arrived ? 0 : p.length * 0.5 ** s.cuts, arrived: s.arrived ? 1 : 0 }
  },
}
