import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PhoneMockupComponent } from '../../../components/phone-mockup/phone-mockup.component';
import { LanguageService } from '../../../core/i18n/language.service';

@Component({
  selector: 'app-showcase-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PhoneMockupComponent],
  template: `
    <section class="section">
      <div class="container grid">
        <div class="phones">
          <app-phone-mockup theme="light" />
          <app-phone-mockup class="phones__second" theme="dark" />
        </div>
        <div>
          <h2>{{ i18n.t('home.showcase.title') }}</h2>
          <p class="lede">{{ i18n.t('home.showcase.lede') }}</p>
        </div>
      </div>
    </section>
  `,
  styles: `
    .section {
      overflow-x: clip;
    }

    .grid {
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: var(--space-10) var(--space-12);
      align-items: center;
    }

    .phones {
      display: flex;
      justify-content: center;
      gap: var(--space-6);
    }

    .phones__second {
      margin-top: var(--space-12);
    }

    .lede {
      margin-top: var(--space-4);
      font-size: var(--fs-lg);
    }

    @media (max-width: 1040px) {
      .grid {
        grid-template-columns: minmax(0, 1fr);
      }

      .grid > :last-child {
        order: -1;
      }
    }

    /* Both phones stay whole enough to compare, one over the other. */
    @media (max-width: 680px) {
      .phones {
        justify-content: flex-start;
        gap: 0;
      }

      .phones__second {
        margin-left: -150px;
      }
    }
  `,
})
export class ShowcaseSectionComponent {
  protected readonly i18n = inject(LanguageService);
}
