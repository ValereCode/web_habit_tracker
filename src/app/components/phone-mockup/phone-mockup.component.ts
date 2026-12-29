import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { DayBoardComponent } from '../day-board/day-board.component';

/** The Today screen in a phone. A picture only: it cannot be used. */
@Component({
  selector: 'app-phone-mockup',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DayBoardComponent],
  host: { 'aria-hidden': 'true', inert: '' },
  template: `
    <div class="phone" [class.theme-light]="theme() === 'light'" [class.theme-dark]="theme() === 'dark'">
      <p class="title">{{ i18n.t('home.board.today') }}</p>
      <p class="date">{{ date() }}</p>
      <app-day-board />
      <div class="bottom">
        <div class="dock lifted">
          <span class="tab tab--active">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" /><path class="tab__check" d="M8 12.300l2.800 2.800L16 9.500" /></svg>
            {{ i18n.t('home.board.today') }}
          </span>
          <span class="tab">
            <svg viewBox="0 0 24 24"><path d="M6 19v-7M12 19V5M18 19v-4" stroke-width="4" /></svg>
            {{ i18n.t('home.board.navStats') }}
          </span>
          <span class="tab">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.500" /><path d="M5 19c0-3 3-5 7-5s7 2 7 5z" /></svg>
            {{ i18n.t('home.board.navProfile') }}
          </span>
        </div>
        <span class="add"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12" /></svg></span>
      </div>
    </div>
  `,
  styleUrl: './phone-mockup.component.css',
})
export class PhoneMockupComponent {
  protected readonly i18n = inject(LanguageService);

  readonly theme = input.required<'light' | 'dark'>();

  protected readonly date = computed(() =>
    new Intl.DateTimeFormat(this.i18n.lang(), { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()),
  );
}
