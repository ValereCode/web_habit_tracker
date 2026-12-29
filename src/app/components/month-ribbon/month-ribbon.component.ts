import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';

interface Piece {
  readonly column: number;
  readonly span: number;
  readonly isCut: boolean;
}

interface Week {
  readonly days: readonly { readonly column: number; readonly day: number; readonly isMissed: boolean }[];
  readonly pieces: readonly Piece[];
}

/** Days of the month on which the example habit was not done. */
const MISSED: ReadonlySet<number> = new Set([4, 12]);

/** Last month, drawn like the calendar of a habit in the app. */
@Component({
  selector: 'app-month-ribbon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div role="img" [attr.aria-label]="i18n.t('home.features.calendar.label')">
      <p class="title">{{ title() }}</p>
      <div class="week week--names">
        @for (name of weekdays(); track $index) {
          <span>{{ name }}</span>
        }
      </div>
      @for (week of weeks; track $index) {
        <div class="week">
          @for (day of week.days; track day.day) {
            <span class="day" [class.day--missed]="day.isMissed" [style.grid-column]="day.column">{{ day.day }}</span>
          }
          @for (piece of week.pieces; track piece.column) {
            <span
              class="ribbon"
              [class.ribbon--cut]="piece.isCut"
              [style.grid-column]="piece.column + ' / span ' + piece.span"
            ></span>
          }
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      --c: #8b5cf6;
      --h: 16px;

      display: block;
    }

    .title {
      margin-bottom: var(--space-4);
      color: var(--text);
      font-size: 1.1875rem;
      font-weight: 700;
    }

    .title::first-letter {
      text-transform: uppercase;
    }

    .week {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      grid-template-rows: 28px 16px;
      margin-bottom: var(--space-3);
      text-align: center;
    }

    .week--names {
      grid-template-rows: 24px;
      margin-bottom: 0;
      color: var(--text-2);
      font-size: var(--fs-sm);
    }

    .day {
      grid-row: 1;
    }

    .day--missed {
      position: relative;
      color: var(--text-2);
    }

    .day--missed::after {
      content: '';
      position: absolute;
      top: 34px;
      left: calc(50% - 2.5px);
      width: 5px;
      height: 5px;
      background: var(--faint);
      border-radius: 50%;
    }

    .ribbon {
      grid-row: 2;
    }
  `,
})
export class MonthRibbonComponent {
  protected readonly i18n = inject(LanguageService);

  private readonly firstDay = lastMonth(new Date());

  protected readonly title = computed(() =>
    new Intl.DateTimeFormat(this.i18n.lang(), { month: 'long', year: 'numeric' }).format(this.firstDay),
  );

  protected readonly weekdays = computed(() => {
    const format = new Intl.DateTimeFormat(this.i18n.lang(), { weekday: 'narrow' });
    // January 1st, 2024 was a Monday.
    return Array.from({ length: 7 }, (_, index) => format.format(new Date(2024, 0, index + 1)));
  });

  protected readonly weeks = weeksOf(this.firstDay);
}

function lastMonth(today: Date): Date {
  return new Date(today.getFullYear(), today.getMonth() - 1, 1);
}

function weeksOf(firstDay: Date): readonly Week[] {
  const length = new Date(firstDay.getFullYear(), firstDay.getMonth() + 1, 0).getDate();
  const offset = (firstDay.getDay() + 6) % 7;
  const weeks: Week[] = [];
  for (let start = 1 - offset; start <= length; start += 7) {
    const days = Array.from({ length: 7 }, (_, index) => ({ column: index + 1, day: start + index }))
      .filter(({ day }) => day >= 1 && day <= length)
      .map((cell) => ({ ...cell, isMissed: MISSED.has(cell.day) }));
    weeks.push({ days, pieces: piecesOf(days) });
  }
  return weeks;
}

function piecesOf(days: Week['days']): readonly Piece[] {
  const pieces: Piece[] = [];
  let run: Week['days'][number][] = [];
  const close = () => {
    const last = run.at(-1);
    if (!last) return;
    pieces.push({ column: run[0].column, span: run.length, isCut: MISSED.has(last.day + 1) });
    run = [];
  };
  for (const day of days) {
    if (day.isMissed) close();
    else run.push(day);
  }
  close();
  return pieces;
}
