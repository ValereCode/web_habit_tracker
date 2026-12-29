import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DayBoardComponent } from '../../../components/day-board/day-board.component';
import { StoreBadgesComponent } from '../../../components/store-badges/store-badges.component';
import { LanguageService } from '../../../core/i18n/language.service';

@Component({
  selector: 'app-hero-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DayBoardComponent, StoreBadgesComponent],
  template: `
    <section class="hero">
      <div class="container intro">
        <h1>{{ i18n.t('home.hero.title') }}</h1>
        <div class="pitch">
          <p class="subtitle">{{ i18n.t('home.hero.subtitle') }}</p>
          <app-store-badges />
          <p class="note">{{ i18n.t('home.hero.note') }}</p>
        </div>
      </div>
      <div class="container">
        <app-day-board class="unrolls" />
        <p class="try">{{ i18n.t('home.hero.try') }}</p>
      </div>
    </section>
  `,
  styles: `
    /* The ribbons come in from the left edge of the screen. */
    .hero {
      padding: 44px 0 var(--space-12);
      overflow-x: clip;
    }

    .intro {
      display: grid;
      grid-template-columns: 1.45fr 1fr;
      gap: var(--space-6) var(--space-12);
      align-items: end;
      margin-bottom: var(--space-10);
    }

    h1 {
      white-space: pre-line;
    }

    .pitch {
      display: grid;
      gap: var(--space-4);
    }

    .subtitle {
      color: var(--text);
      font-size: 1.1875rem;
      line-height: 1.5;
    }

    .note {
      font-size: var(--fs-sm);
    }

    .try {
      margin-top: var(--space-4);
      text-align: right;
    }

    @media (max-width: 900px) {
      .hero {
        padding-top: var(--space-6);
      }

      .intro {
        grid-template-columns: 1fr;
        margin-bottom: var(--space-8);
      }
    }
  `,
})
export class HeroSectionComponent {
  protected readonly i18n = inject(LanguageService);
}
