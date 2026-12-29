import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeaturesSectionComponent } from './sections/features-section.component';
import { FinalCtaSectionComponent } from './sections/final-cta-section.component';
import { GamificationSectionComponent } from './sections/gamification-section.component';
import { HeroSectionComponent } from './sections/hero-section.component';
import { PrivacySectionComponent } from './sections/privacy-section.component';
import { ShowcaseSectionComponent } from './sections/showcase-section.component';
import { StatsSectionComponent } from './sections/stats-section.component';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeroSectionComponent,
    FeaturesSectionComponent,
    StatsSectionComponent,
    ShowcaseSectionComponent,
    GamificationSectionComponent,
    PrivacySectionComponent,
    FinalCtaSectionComponent,
  ],
  template: `
    <app-hero-section />
    <app-features-section />
    <app-stats-section />
    <app-showcase-section />
    <app-gamification-section />
    <app-privacy-section />
    <app-final-cta-section />
  `,
})
export class HomeComponent {}
