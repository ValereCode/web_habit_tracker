import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DemoHabitsService, PAST_DAYS } from '../../core/demo/demo-habits.service';
import { LanguageService } from '../../core/i18n/language.service';

/** The Today screen of the app: one ribbon per habit, one circle to check. */
@Component({
  selector: 'app-day-board',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './day-board.component.html',
  styleUrl: './day-board.component.css',
})
export class DayBoardComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly demo = inject(DemoHabitsService);

  private readonly today = new Date();

  protected readonly todayLabel = computed(() => ({
    weekday: this.format({ weekday: 'short' }, this.today),
    day: this.today.getDate(),
  }));

  protected readonly pastDays = computed(() =>
    Array.from({ length: PAST_DAYS }, (_, index) => {
      const ago = index + 1;
      const date = new Date(this.today);
      date.setDate(date.getDate() - ago);
      return {
        ago,
        weekday: this.format({ weekday: 'narrow' }, date),
        day: date.getDate(),
        isFull: this.demo.fullDays.has(ago),
      };
    }),
  );

  private format(options: Intl.DateTimeFormatOptions, date: Date): string {
    return new Intl.DateTimeFormat(this.i18n.lang(), options).format(date);
  }
}
