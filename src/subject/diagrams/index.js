/**
 * Diagram registry for this subject's reference sheet. An entry's "diagram" field in a module's
 * "equations" list names one of these. scripts/check-content.mjs reads the keys between the
 * braces below, so keep one per line.
 */
import * as D from './shapes.jsx'

export const DIAGRAMS = {
  'claim-reason': D.ClaimReason,
  'one-stuff': D.OneStuff,
  supports: D.Supports,
  centered: D.Centered,
  river: D.River,
  'from-nothing': D.FromNothing,
  unchanging: D.Unchanging,
  halves: D.Halves,
  'endless-sum': D.EndlessSum,
  atoms: D.Atoms,
}
