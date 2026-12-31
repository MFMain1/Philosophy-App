/**
 * atom-letters: the same few atoms, in another order, make another thing (Aristotle's comparison
 * of atoms with letters). Tap two atoms to trade their places. Without the void nothing can move.
 * params: letters, words { WORD: meaning }, target (a word), void (a toggle).
 * Outputs inPlace: how many letters stand where the target word has them.
 */
import { COLORS, clear, circle, dot, readout, roundRect, text } from '../../utils/draw.js'

const HUES = [COLORS.cyan, COLORS.amber, COLORS.lime, COLORS.violet, COLORS.pink]

export default {
  defaults: { letters: 'TEA', words: { TEA: 'something to drink', EAT: 'something to do', ATE: 'something already done' }, target: null, void: true },
  aspect: 1.25,

  init(p) {
    const atoms = [...p.letters].map((ch, i) => ({ ch, color: HUES[i % HUES.length], slot: i, x: i }))
    return { atoms, picked: null, swaps: 0, shake: 0 }
  },

  layout(w, h, p) {
    const n = p.letters.length
    const r = Math.min(34, (w - 60) / (n * 2.9))
    return { r, gap: p.void ? r * 2.9 : r * 2, cx: w / 2, cy: h * 0.44 }
  },

  word: (s) => [...s.atoms].sort((a, b) => a.slot - b.slot).map((a) => a.ch).join(''),
  xOf: (slot, n, L) => L.cx + (slot - (n - 1) / 2) * L.gap,

  step(s, dt) {
    for (const a of s.atoms) a.x += (a.slot - a.x) * Math.min(1, dt * 9)
    s.shake = Math.max(0, s.shake - dt)
  },

  draw(ctx, s, p, view) {
    const { w, h, layout: L } = view
    const n = s.atoms.length
    clear(ctx, w, h)
    const half = ((n - 1) / 2) * L.gap + L.r + (p.void ? 22 : 3)
    ctx.save()
    ctx.strokeStyle = p.void ? COLORS.faint : COLORS.pink
    ctx.lineWidth = p.void ? 1.5 : 4
    if (p.void) ctx.setLineDash([5, 6])
    const tall = L.r + (p.void ? 34 : 3)
    roundRect(ctx, L.cx - half, L.cy - tall, half * 2, tall * 2, p.void ? 18 : 6)
    ctx.stroke()
    ctx.restore()
    s.atoms.forEach((a, i) => {
      const jig = s.shake > 0 ? Math.sin(s.shake * 60) * 1.5 : 0
      const x = this.xOf(a.x, n, L) + jig
      // Trading atoms pass over and under each other through the empty space.
      const y = L.cy - Math.sin(Math.min(1, Math.abs(a.slot - a.x)) * Math.PI) * (L.r + 4) * (i % 2 ? 1 : -1)
      if (s.picked === i) dot(ctx, x, y, L.r + 8, a.color, 0.28)
      dot(ctx, x, y, L.r, a.color)
      circle(ctx, x, y, L.r - 4, { color: COLORS.bg, width: 1.5, alpha: 0.5 })
      text(ctx, a.ch, x, y + 1, { align: 'center', size: L.r * 1.05, weight: 800, color: COLORS.bg })
    })
    const word = this.word(s)
    const meaning = p.words[word]
    readout(ctx, 10, 8, [['Atoms: ', COLORS.muted], [String(n), COLORS.text]])
    readout(ctx, w - 10, 8, [['Added 0, lost 0', COLORS.lime]], { align: 'right' })
    text(ctx, word, L.cx, h - 52, { align: 'center', size: 22, weight: 800, color: COLORS.text })
    text(ctx, !p.void ? 'No empty space: packed solid, nothing can move.' : meaning ?? 'not a word, but every atom is still here', L.cx, h - 26, { align: 'center', size: 13, color: p.void ? COLORS.muted : COLORS.pink })
  },

  pointerDown(s, pt, p, view) {
    const L = view.layout
    const n = s.atoms.length
    const hit = s.atoms.findIndex((a) => Math.hypot(this.xOf(a.slot, n, L) - pt.x, L.cy - pt.y) < Math.max(26, L.gap / 2))
    if (hit < 0) return false
    if (!p.void) {
      s.picked = null
      s.shake = 0.35
    } else if (s.picked === null) s.picked = hit
    else if (s.picked === hit) s.picked = null
    else {
      const a = s.atoms[s.picked]
      const b = s.atoms[hit]
      ;[a.slot, b.slot] = [b.slot, a.slot]
      s.picked = null
      s.swaps += 1
    }
    s.changed = true
    return true
  },

  action(s, id, p) {
    if (id === 'reset') Object.assign(s, this.init(p))
    s.changed = true
  },

  output(s, p) {
    const word = this.word(s)
    return { swaps: s.swaps, inPlace: p.target ? [...p.target].filter((ch, i) => word[i] === ch).length : null }
  },
}
