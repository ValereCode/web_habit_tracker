import { Injectable, computed, signal } from '@angular/core';
import { TranslationKey } from '../i18n/translation-keys';
import { History, Weave, buildHistory, weave } from './weave';

export interface DemoHabit {
  readonly nameKey: TranslationKey;
  readonly icon: string;
  readonly color: string;
  /** Color of the check mark: at least 3:1 on `color`. */
  readonly onColor: string;
  readonly history: History;
  readonly weave: Weave;
}

/** Enough past days for the ribbons to leave a very wide screen. */
export const PAST_DAYS = 70;

const WHITE = '#ffffff';
const INK = '#0b1224';

function habit(
  nameKey: TranslationKey,
  icon: string,
  color: string,
  onColor: string,
  base: History,
  recent: History,
): DemoHabit {
  const history = buildHistory(base, recent, PAST_DAYS);
  return { nameKey, icon, color, onColor, history, weave: weave(history) };
}

const HABITS: readonly DemoHabit[] = [
  habit('home.board.guitar', '🎸', '#ec4899', WHITE, '.x.xx.x', 'x.xx-.x.'),
  habit('home.board.meditate', '🧘', '#8b5cf6', WHITE, 'xxxxxxxxxxxx-xxxxx-', 'xxxxxx'),
  habit('home.board.water', '💧', '#0ea5e9', INK, 'xxxx-xxxxxxxxxxx-', 'xxxxxxxx-xxx'),
  habit('home.board.run', '🏃', '#10b981', INK, 'x.x.xx.', 'x.x.xxx-'),
  habit('home.board.read', '📚', '#6366f1', WHITE, 'xxxxxxxxxxxxxxxxx-', 'xxxxxxxxxxxx'),
];

const DONE_ON_ARRIVAL: readonly boolean[] = [false, true, false, true, true];

/** The habits shown on the site. Shared, so every board shows the same day. */
@Injectable({ providedIn: 'root' })
export class DemoHabitsService {
  readonly habits = HABITS;

  private readonly _doneToday = signal<readonly boolean[]>(DONE_ON_ARRIVAL);
  readonly doneToday = this._doneToday.asReadonly();
  readonly doneCount = computed(() => this._doneToday().filter(Boolean).length);

  /** Past days on which every habit due was done, in days before today. */
  readonly fullDays: ReadonlySet<number> = new Set(
    Array.from({ length: PAST_DAYS }, (_, index) => PAST_DAYS - index).filter((ago) =>
      HABITS.every(({ history }) => history[PAST_DAYS - ago] !== '-'),
    ),
  );

  toggle(index: number): void {
    this._doneToday.update((done) => done.map((value, i) => (i === index ? !value : value)));
  }

  streak(index: number): number {
    return HABITS[index].weave.streak + (this._doneToday()[index] ? 1 : 0);
  }
}
