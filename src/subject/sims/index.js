/**
 * Simulation registry for this subject. A lesson step names a sim by its key ("type") and passes
 * params; the engine's SimCanvas (src/components/SimCanvas.jsx) runs it at 60fps with touch input.
 * To add a simulation: write a model file in this folder with the shape below, then list it here.
 * scripts/check-content.mjs reads the keys of SIMS below, so keep one per line.
 *
 * Model shape:
 *   defaults        default params (lesson JSON params are merged over these)
 *   aspect          canvas width / height
 *   init(params)    -> mutable state
 *   layout(w, h, params)            -> frames and positions (recomputed on resize)
 *   step(state, dt, params)         fixed timestep update, dt in seconds (optional)
 *   draw(ctx, state, params, view)  view = { w, h, layout }
 *   pointerDown/Move/Up(state, pt, params, view)  pt = { x, y } in CSS px (optional)
 *   action(state, id, params)       button presses (optional)
 *   output(state, params)           -> values a puzzle goal can check (optional)
 * A model sets state.changed = true when its output changes.
 * Shared drawing helpers (grid, axes, arrows, readouts) live in src/utils/draw.js.
 */
import oneStuff from './oneStuff.js'
import holdEarth from './holdEarth.js'
import river from './river.js'
import traceBack from './traceBack.js'
import zenoRunner from './zenoRunner.js'
import atomLetters from './atomLetters.js'

export const SIMS = {
  'one-stuff': oneStuff,
  'hold-earth': holdEarth,
  river,
  'trace-back': traceBack,
  'zeno-runner': zenoRunner,
  'atom-letters': atomLetters,
}
