import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { TranslationKey } from '../../core/i18n/translation-keys';

interface Store {
  readonly label: TranslationKey;
  readonly url: string;
}

/**
 * Stores where the app can be downloaded. Add an entry once it is published:
 * `{ label: 'common.download.android', url: 'https://play.google.com/…' }`
 * or `{ label: 'common.download.ios', url: 'https://apps.apple.com/…' }`.
 */
const STORES: readonly Store[] = [];

/** Where to get the app: download links, or a notice until there is one. */
@Component({
  selector: 'app-store-badges',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (store of stores; track store.label) {
      <a [href]="store.url">{{ i18n.t(store.label) }}</a>
    } @empty {
      <p>{{ i18n.t('common.download.comingSoon') }}</p>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-3);
    }

    a {
      padding: 14px 26px;
      color: #ffffff;
      font-weight: 600;
      background: var(--focus-fill);
      border-radius: var(--radius-pill);
      transition: transform var(--press) var(--ease-out);
    }

    a:active {
      transform: scale(0.97);
    }

    a:focus-visible {
      border-radius: var(--radius-pill);
    }

    p {
      color: var(--accent);
      font-weight: 600;
    }
  `,
})
export class StoreBadgesComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly stores = STORES;
}
