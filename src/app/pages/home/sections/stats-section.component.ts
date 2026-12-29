import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { YearHeatmapComponent } from '../../../components/year-heatmap/year-heatmap.component';
import { LanguageService } from '../../../core/i18n/language.service';

@Component({
  selector: 'app-stats-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [YearHeatmapComponent],
  template: `
    <section class="section" id="stats">
      <div class="container">
        <h2>{{ i18n.t('home.stats.title') }}</h2>
        <p class="lede">{{ i18n.t('home.stats.lede') }}</p>
        <app-year-heatmap />
      </div>
    </section>
  `,
  styles: `
    .section {
      overflow-x: clip;
    }

    .lede {
      max-width: 620px;
      margin: var(--space-4) 0 var(--space-10);
      font-size: var(--fs-lg);
    }
  `,
})
export class StatsSectionComponent {
  protected readonly i18n = inject(LanguageService);
}
