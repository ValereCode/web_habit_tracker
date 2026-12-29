import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/i18n/language.service';
import { TranslationKey } from '../../core/i18n/translation-keys';

export interface DocumentSection {
  readonly title: TranslationKey;
  readonly body: TranslationKey;
  readonly points?: readonly TranslationKey[];
}

/** Layout shared by the privacy policy, the terms and the legal notice. */
@Component({
  selector: 'app-legal-document',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './legal-document.component.html',
  styleUrl: './legal-document.component.css',
})
export class LegalDocumentComponent {
  protected readonly i18n = inject(LanguageService);

  readonly title = input.required<TranslationKey>();
  readonly updated = input<TranslationKey | null>(null);
  readonly intro = input<TranslationKey | null>(null);
  readonly sections = input.required<readonly DocumentSection[]>();
  /** Heading and body of the closing note. */
  readonly contact = input<DocumentSection | null>(null);
}
