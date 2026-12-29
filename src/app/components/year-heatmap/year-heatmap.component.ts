import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';

interface HeatWeek {
  readonly monday: Date;
  /** Month starting in this week, if any. */
  readonly month: Date | null;
  /** Activity from 0 to 4, Monday first. */
  readonly levels: readonly number[];
}

const WEEKS = 53;
const LEVELS = [0, 1, 2, 3, 4];

/** Twelve months of an example profile, drawn like the Stats screen. */
@Component({
  selector: 'app-year-heatmap',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="year" role="img" [attr.aria-label]="i18n.t('home.stats.label')">
      @for (week of weeks; track week.monday.getTime()) {
        <div class="week">
          <span class="month">{{ monthName(week.month) }}</span>
          @for (level of week.levels; track $index) {
            <span class="cell" [style.background]="'var(--heat-' + level + ')'"></span>
          }
        </div>
      }
    </div>
    <div class="legend">
      <p>{{ activeDays }} {{ i18n.t('home.stats.activeDays') }}</p>
      <p class="legend__scale" aria-hidden="true">
        {{ i18n.t('home.stats.less') }}
        @for (level of levels; track level) {
          <span class="cell" [style.background]="'var(--heat-' + level + ')'"></span>
        }
        {{ i18n.t('home.stats.more') }}
      </p>
    </div>
  `,
  styles: `
    /* The latest weeks stay in view; older ones run off the left edge. */
    .year {
      display: flex;
      justify-content: flex-end;
      gap: 4px;
    }

    .week {
      display: grid;
      flex: 1 0 17px;
      grid-template-rows: 28px;
      align-content: start;
      gap: 4px;
    }

    .month {
      width: 0;
      color: var(--text-2);
      font-size: var(--fs-sm);
      white-space: nowrap;
    }

    .cell {
      aspect-ratio: 1;
      min-width: 17px;
      border-radius: 5px;
    }

    .legend {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: var(--space-2) var(--space-6);
      margin-top: var(--space-5);
    }

    .legend__scale {
      display: flex;
      align-items: center;
      gap: 6px;
    }
  `,
})
export class YearHeatmapComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly levels = LEVELS;
  protected readonly weeks = buildYear(new Date());
  protected readonly activeDays = this.weeks.flatMap((week) => week.levels).filter((level) => level > 0).length;

  private readonly monthFormat = computed(
    () => new Intl.DateTimeFormat(this.i18n.lang(), { month: 'short' }),
  );

  protected monthName(month: Date | null): string {
    return month ? this.monthFormat().format(month) : '';
  }
}

function buildYear(today: Date): readonly HeatWeek[] {
  const thisWeekday = (today.getDay() + 6) % 7;
  return Array.from({ length: WEEKS }, (_, week) => {
    const monday = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - thisWeekday - (WEEKS - 1 - week) * 7,
    );
    const days = week === WEEKS - 1 ? thisWeekday + 1 : 7;
    return {
      monday,
      // The first column has no room before the next label.
      month: week > 0 && monday.getDate() <= 7 ? monday : null,
      levels: Array.from({ length: days }, (_, day) => levelOf(week, day)),
    };
  });
}

/** Steady pseudo-random activity that grows over the year. */
function levelOf(week: number, day: number): number {
  const seed = Math.sin(week * 12.9898 + day * 78.233) * 43758.5453;
  const noise = seed - Math.floor(seed);
  const progress = week / WEEKS;
  return Math.min(4, Math.max(0, Math.floor((noise * 0.62 + progress * 0.5 - 0.06) * 5)));
}
