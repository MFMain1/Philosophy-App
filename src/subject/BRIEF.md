# Subject brief: philosophy

What this app teaches and what has been decided, so any new work starts from the same place.

This repository is public. Leave out names, employers and anything personal.

## Goal

Know the history of philosophy and the ideas of its great thinkers, in time order, so the learner sees how each idea answers an older one and changes over time. Use those ideas to reason better. It starts at ground zero: no background is assumed.

## Look

An old manuscript: paper-colored text on dark brown ink, with red ink for buttons and highlights. The Home Screen icon is a Greek column in ink on light paper. Physics is cyan on navy and AI is neon green on near-black, so neither can be confused with it. The accent is never amber or gold, because the engine marks a missed answer in amber.

## Teaching voices

1. Hook card, "The Question": a storyteller who puts the learner in the place and year where the question came up. It also says which earlier thinker is being answered.
2. Picture card, "Thought Experiment": the learner handles the case before anyone names the theory.
3. Explain card, "The Argument": Bertrand Russell's plain prose, one reason at a time.
4. Sanity checks, "The Objection": the next thinker answers back, then the idea is pushed to an extreme and tried at another scale.

## Decisions

- Storage id: philosophy-app (never change it).
- Ids: modules are phil01 to phil26, lessons phil01-l1 and so on, questions start with their lesson id, and phase exams are phil-phase1-exam to phil-phase6-exam. Never use module01, m01-, p1- or phase1-exam: the template's sample lesson used them while this app was already live, so a save can hold them.
- Order: by date. Where traditions ran side by side (Greece, India, China), the lesson says so.
- Four questions run through every phase: What is real? How do we know? How should we live? What is a self?
- The last lesson of every phase is a debate: one question, argued by the thinkers met so far.
- Question formats: sort the claims, put in order and find the weak step (engine 1.8.0), plus multiple choice and touch simulations. Every lesson uses at least three of them.
- Weak step questions write out the step the thinker never said, and that is usually the answer. Each other line says why it holds.
- Keypad: only where numbers help the argument (Modules 13, 15, 17 and 24).
- Reference sheet: key ideas in plain words, called the Idea sheet. One or two sentences per entry, named after the thinker, because the entry stays on screen above its questions.
- Thinking tools tab: each tool arrives when the thinker who made it famous does (the counterexample with Socrates, the valid argument with Aristotle). Module 1 brings the first five: claim and reason, the unsaid step, ask again, look for a difference, follow it to the absurd.
- Difficulty: no derivations. Debates get longer as more thinkers join.
- Sources: every reading pointer names a specific book, chapter or section, checked before its lesson ships.
- Honest history: say so when the evidence is thin or scholars disagree (Thales left no book, the famous river line comes from Plato, and how strict Parmenides was is still argued). Describe what a fragment says in our own words.
- The phase exam grows with its phase, at least three questions per written module. It opens once all modules of the phase are written and finished.

## Curriculum status

6 phases, 26 modules, 81 lessons, agreed 31Dec2026. All 26 show on the Path tab, with planned lesson titles in `src/subject/data/curriculum.json`. Module 1 is written: 3 lessons, its exam and 4 questions for the Phase 1 exam. Module 2, Socrates, is next, and it brings the counterexample, which Module 1 already mentions.

1. Greece, the first reasons (about 600 to 322 BCE): 1 The first philosophers, 2 Socrates, 3 Plato, 4 Aristotle.
2. India, China and the art of living (about 500 BCE to 200 CE): 5 The Buddha, 6 Confucius and Zhuangzi, 7 Epicurus and the Stoics, 8 The Skeptics.
3. Faith and reason (about 400 to 1350): 9 Augustine, 10 Avicenna, al-Ghazali and Averroes, 11 Anselm, Aquinas and Ockham.
4. The modern turn (1641 to 1788): 12 Descartes, 13 Hobbes and Pascal, 14 Spinoza, Locke and Leibniz, 15 Hume, 16 Kant.
5. Freedom, happiness and history (1789 to 1907): 17 Wollstonecraft, Bentham and Mill, 18 Hegel and Marx, 19 Kierkegaard and Nietzsche, 20 Peirce and James.
6. The last hundred years or so (1900s to today): 21 Russell and Wittgenstein, 22 Sartre, de Beauvoir and Camus, 23 Popper and Kuhn, 24 Foot, Rawls and Nozick, 25 Turing, Nagel, Searle and Parfit, 26 The long conversation.
