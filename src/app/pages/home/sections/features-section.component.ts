import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MonthRibbonComponent } from '../../../components/month-ribbon/month-ribbon.component';
import { LanguageService } from '../../../core/i18n/language.service';
import { TranslationKey } from '../../../core/i18n/translation-keys';

interface Feature {
  readonly title: TranslationKey;
  readonly description: TranslationKey;
}

const FEATURES: readonly Feature[] = [
  { title: 'home.features.frequency.title', description: 'home.features.frequency.desc' },
  { title: 'home.features.catchUp.title', description: 'home.features.catchUp.desc' },
  { title: 'home.features.reminders.title', description: 'home.features.reminders.desc' },
  { title: 'home.features.customization.title', description: 'home.features.customization.desc' },
];

@Component({
  selector: 'app-features-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MonthRibbonComponent],
  template: `
    <section class="section" id="features">
      <div class="container grid">
        <div>
          <h2>{{ i18n.t('home.features.title') }}</h2>
          <p class="lede">{{ i18n.t('home.features.lede') }}</p>
          <ul>
            @for (feature of features; track feature.title) {
              <li>
                <h3>{{ i18n.t(feature.title) }}</h3>
                <p>{{ i18n.t(feature.description) }}</p>
              </li>
            }
          </ul>
        </div>
        <app-month-ribbon />
      </div>
    </section>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: var(--space-12) var(--space-16);
      align-items: center;
    }

    .lede {
      margin-top: var(--space-4);
      font-size: var(--fs-lg);
    }

    ul {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-6) var(--space-8);
      margin-top: var(--space-10);
    }

    h3 {
      margin-bottom: var(--space-1);
      font-size: 1.0625rem;
    }

    @media (max-width: 900px) {
      .grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    @media (max-width: 480px) {
      ul {
        grid-template-columns: 1fr;
        gap: var(--space-5);
        margin-top: var(--space-8);
      }
    }
  `,
})
export class FeaturesSectionComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly features = FEATURES;
}
