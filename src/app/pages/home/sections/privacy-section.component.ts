import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/i18n/language.service';

/** The languages of the app, each in its own name. */
const LANGUAGES: readonly { readonly code: string; readonly name: string }[] = [
  { code: 'fr', name: 'Français' },
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'de', name: 'Deutsch' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Português' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'pl', name: 'Polski' },
  { code: 'ru', name: 'Русский' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'zh', name: '中文' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'ar', name: 'العربية' },
];

@Component({
  selector: 'app-privacy-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="section">
      <div class="container grid">
        <div>
          <h2>{{ i18n.t('home.privacy.title') }}</h2>
          <p class="lede">{{ i18n.t('home.privacy.desc') }}</p>
          <a routerLink="/confidentialite">{{ i18n.t('home.privacy.cta') }}</a>
        </div>
        <div id="languages">
          <h2>{{ i18n.t('home.languages.title') }}</h2>
          <ul>
            @for (language of languages; track language.code) {
              <li [attr.lang]="language.code">{{ language.name }}</li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-12) var(--space-16);
    }

    h2 {
      font-size: clamp(1.45rem, 2.5vw, 1.9rem);
    }

    .lede {
      margin: var(--space-4) 0;
      font-size: var(--fs-lg);
    }

    a {
      color: var(--accent);
      font-weight: 600;
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 4px;
    }

    ul {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-1) var(--space-5);
      margin-top: var(--space-4);
      color: var(--text-2);
      font-size: 1.1875rem;
      font-weight: 500;
    }

    @media (max-width: 900px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class PrivacySectionComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly languages = LANGUAGES;
}
