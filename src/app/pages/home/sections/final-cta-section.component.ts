import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { StoreBadgesComponent } from '../../../components/store-badges/store-badges.component';
import { LanguageService } from '../../../core/i18n/language.service';

/** Closes the page with the ribbon that opens the app's onboarding. */
@Component({
  selector: 'app-final-cta-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [StoreBadgesComponent],
  template: `
    <section class="final">
      <svg class="wave" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <path id="wave" d="M-40 190 C 160 190 220 60 420 60 S 700 200 900 200 S 1220 40 1480 40" />
        </defs>
        <use href="#wave" stroke="#5a5cea" stroke-width="58" />
        <use href="#wave" stroke="#6366f1" stroke-width="50" />
        <use href="#wave" stroke="#7476f3" stroke-width="22" transform="translate(0 -9)" />
        @for (check of checks; track check.x) {
          <g [attr.transform]="'translate(' + check.x + ' ' + check.y + ')'">
            <circle r="46" class="wave__ring" />
            <circle r="39" fill="#6366f1" />
            <path d="M-15 1 L-5 11 L16 -11" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
          </g>
        }
      </svg>
      <div class="container body">
        <h2>{{ i18n.t('home.finalCta.title') }}</h2>
        <p>{{ i18n.t('home.finalCta.lede') }}</p>
        <app-store-badges />
      </div>
    </section>
  `,
  styles: `
    .final {
      padding: var(--space-6) 0 88px;
      overflow-x: clip;
    }

    .wave {
      display: block;
      width: 100%;
      height: 260px;
      fill: none;
    }

    .wave__ring {
      fill: var(--surface);
    }

    .body {
      margin-top: var(--space-8);
    }

    .body p {
      margin: var(--space-3) 0 var(--space-6);
      font-size: var(--fs-lg);
    }

    @media (max-width: 768px) {
      .final {
        padding-bottom: var(--space-16);
      }

      .wave {
        height: 180px;
      }
    }
  `,
})
export class FinalCtaSectionComponent {
  protected readonly i18n = inject(LanguageService);

  /** Points of the wave, close to the middle so that a phone shows them too. */
  protected readonly checks = [
    { x: 420, y: 60 },
    { x: 660, y: 130 },
    { x: 900, y: 200 },
  ];
}
