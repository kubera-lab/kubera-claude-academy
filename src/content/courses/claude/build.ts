// Compact builders for the guided lessons of course 10. Text pairs are [English, Russian].
import type { ChoiceQ, Lesson, Source, Term } from '../../types.ts';

export type P = [string, string];
const l = ([en, ru]: P) => ({ en, ru });

export const term = (en: string, say: string, ru: string, def: P): Term => ({ en, say, ru, def: l(def) });

/** Options are written with the right answer anywhere; a fixed rotation per id spreads right answers across positions. */
export const q = (id: string, prompt: P, options: P[], correct: number, why: P): ChoiceQ => {
  const shift = [...id].reduce((a, ch) => a + ch.charCodeAt(0), 0) % options.length;
  const rotated = options.map((_, i) => options[(i + shift) % options.length]);
  return { id, prompt: l(prompt), options: rotated.map(l), correct: (correct - shift + options.length) % options.length, why: l(why) };
};

export interface GuidedSpec {
  id: string;
  minutes: number;
  title: P;
  situation: P;
  theory: P[];
  terms: Term[];
  steps: P[];
  /** Weak and strong request, side by side. */
  compare: P;
  prompts: { title: P; text: P }[];
  practiceCase: { title: P; text: P };
  practice: P[];
  caveats: P[];
  quiz: ChoiceQ[];
  takeaways: P[];
  sources: Source[];
}

export function guided(x: GuidedSpec): Lesson {
  return {
    id: x.id,
    v: 1,
    minutes: x.minutes,
    title: l(x.title),
    explain: x.theory.map(l),
    example: l(x.compare),
    sources: x.sources,
    exercise: { kind: 'choice', warmup: true, questions: x.quiz },
    guide: {
      situation: l(x.situation),
      terms: x.terms,
      steps: x.steps.map(l),
      prompts: x.prompts.map((p) => ({ title: l(p.title), text: l(p.text) })),
      practiceCase: { title: l(x.practiceCase.title), text: l(x.practiceCase.text) },
      practice: x.practice.map(l),
      caveats: x.caveats.map(l),
      takeaways: x.takeaways.map(l),
    },
  };
}
