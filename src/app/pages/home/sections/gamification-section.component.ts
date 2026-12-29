import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MedalComponent } from '../../../components/medal/medal.component';
import { LanguageService } from '../../../core/i18n/language.service';
import { TranslationKey } from '../../../core/i18n/translation-keys';

interface Badge {
  readonly icon: string;
  readonly label: TranslationKey;
  readonly isWon: boolean;
}

/** The badges of the app, as an example profile would see them. */
const BADGES: readonly Badge[] = [
  { icon: '🔥', label: 'home.gamification.badge7', isWon: true },
  { icon: '⚡', label: 'home.gamification.badge14', isWon: true },
  { icon: '💎', label: 'home.gamification.badge30', isWon: false },
  { icon: '👑', label: 'home.gamification.badge100', isWon: false },
  { icon: '🌟', label: 'home.gamification.badgeMulti', isWon: true },
  { icon: '🚀', label: 'home.gamification.badgeLevel', isWon: false },
];

@Component({
  selector: 'app-gamification-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MedalComponent],
  template: `
    <section class="section" id="badges">
      <div class="container">
        <div class="head">
          <div>
            <h2>{{ i18n.t('home.gamification.title') }}</h2>
            <p class="lede">{{ i18n.t('home.gamification.lede') }}</p>
          </div>
          <div class="level">
            <p><strong>{{ i18n.t('home.gamification.level') }}</strong> 620 / {{ xpPerLevel() }} XP</p>
            <div class="meter" aria-hidden="true"><span class="ribbon ribbon--cut"></span></div>
          </div>
        </div>
        <ul class="medals">
          @for (badge of badges; track badge.label) {
            <li><app-medal [icon]="badge.icon" [label]="i18n.t(badge.label)" [isWon]="badge.isWon" /></li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .head {
      display: grid;
      grid-template-columns: 1.45fr 1fr;
      gap: var(--space-8) var(--space-12);
      align-items: end;
    }

    .lede {
      max-width: 620px;
      margin-top: var(--space-4);
      font-size: var(--fs-lg);
    }

    .level strong {
      margin-right: var(--space-2);
      color: var(--text);
      font-size: 1.1875rem;
    }

    .meter {
      --h: 22px;
      --c: var(--focus);

      margin-top: var(--space-3);
      background: linear-gradient(var(--faint) 0 0) center / 100% 2px no-repeat;
    }

    .meter .ribbon {
      width: 62%;
    }

    .medals {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: var(--space-8) var(--space-4);
      margin-top: var(--space-12);
    }

    @media (max-width: 900px) {
      .head {
        grid-template-columns: 1fr;
      }

      .medals {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  `,
})
export class GamificationSectionComponent {
  protected readonly i18n = inject(LanguageService);
  protected readonly badges = BADGES;

  protected xpPerLevel(): string {
    return new Intl.NumberFormat(this.i18n.lang()).format(1000);
  }
}
