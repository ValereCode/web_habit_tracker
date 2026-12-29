import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';

@Component({
  selector: 'app-language-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="toggle" role="group" [attr.aria-label]="i18n.t('nav.language')">
      <button
        type="button"
        [attr.aria-pressed]="i18n.lang() === 'fr'"
        (click)="i18n.setLang('fr')"
        aria-label="Français"
      >FR</button>
      <button
        type="button"
        [attr.aria-pressed]="i18n.lang() === 'en'"
        (click)="i18n.setLang('en')"
        aria-label="English"
      >EN</button>
    </div>
  `,
  styles: `
    .toggle {
      display: flex;
      padding: 3px;
      background: var(--surface-muted);
      border-radius: var(--radius-pill);
    }

    button {
      min-width: 42px;
      height: 34px;
      padding: 0;
      color: var(--text-2);
      font-size: var(--fs-sm);
      font-weight: 600;
      background: none;
      border: 0;
      border-radius: var(--radius-pill);
      transition: color var(--quick) var(--ease-out);
    }

    button:hover {
      color: var(--text);
    }

    button[aria-pressed='true'] {
      color: var(--text);
      background: var(--surface);
      box-shadow: 0 1px 3px var(--shadow);
    }
  `,
})
export class LanguageToggleComponent {
  protected readonly i18n = inject(LanguageService);
}
