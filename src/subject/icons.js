/**
 * subject/icons.js: the icons that stand for this subject inside the app.
 * Pick any icon from https://lucide.dev/icons (they are bundled, so they work offline):
 * import it by its name in PascalCase and assign it below.
 *
 * The Home Screen icon and favicon are image files in public/ (see NEW_SUBJECT.md).
 */
import { Landmark, ScrollText, Wrench } from 'lucide-react'

/** Spins on the loading screen while saved progress opens. */
export const AppIcon = Landmark

/** The idea sheet: its bottom tab and the header button inside lessons and exams. */
export const ReferenceIcon = ScrollText

/** The Thinking tools tab and its hint cards. */
export const SkillsIcon = Wrench
