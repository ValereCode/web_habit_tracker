/** Past days of a habit, oldest first: `x` done, `.` rest day, `-` missed. */
export type History = string;

/** A run of completed days. Positions count days before today: 1 is yesterday. */
export interface Band {
  readonly newest: number;
  readonly length: number;
  /** Whether a missed day broke the run right after this band. */
  readonly isCut: boolean;
}

/** Rest days that carry a run from one band to the next, or up to today. */
export interface Thread {
  readonly newest: number;
  readonly length: number;
}

export interface Weave {
  readonly bands: readonly Band[];
  readonly threads: readonly Thread[];
  /** Missed days, in days before today. */
  readonly missed: readonly number[];
  /** Completed days in the run still going on, today excluded. */
  readonly streak: number;
  readonly isAlive: boolean;
  readonly isYesterdayDone: boolean;
}

/** Repeats `base` before `recent` until the history is `length` days long. */
export function buildHistory(base: History, recent: History, length: number): History {
  const missing = Math.max(0, length - recent.length);
  const repeated = base.repeat(Math.ceil(missing / base.length));
  return repeated.slice(repeated.length - missing) + recent;
}

/** Turns a history into the pieces of ribbon to draw. */
export function weave(history: History): Weave {
  const total = history.length;
  const runs = [...history.matchAll(/x+/g)];
  const bands: Band[] = [];
  const threads: Thread[] = [];

  runs.forEach((run, index) => {
    const end = run.index + run[0].length;
    const nextStart = runs[index + 1]?.index ?? total;
    const gap = history.slice(end, nextStart);
    const isCut = gap.includes('-');
    bands.push({ newest: total - end + 1, length: run[0].length, isCut });
    if (gap.length > 0 && !isCut) {
      threads.push({ newest: total - nextStart + 1, length: gap.length });
    }
  });

  const current = history.slice(history.lastIndexOf('-') + 1);
  const streak = current.replaceAll('.', '').length;
  return {
    bands,
    threads,
    missed: [...history].flatMap((day, index) => (day === '-' ? [total - index] : [])),
    streak,
    isAlive: streak > 0,
    isYesterdayDone: history.endsWith('x'),
  };
}
