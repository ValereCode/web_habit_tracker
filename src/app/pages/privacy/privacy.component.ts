import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  DocumentSection,
  LegalDocumentComponent,
} from '../../components/legal-document/legal-document.component';

const SECTIONS: readonly DocumentSection[] = [
  { title: 'privacy.s1.title', body: 'privacy.s1.body' },
  {
    title: 'privacy.s2.title',
    body: 'privacy.s2.body',
    points: ['privacy.s2.point1', 'privacy.s2.point2', 'privacy.s2.point3'],
  },
  { title: 'privacy.s3.title', body: 'privacy.s3.body' },
  { title: 'privacy.s4.title', body: 'privacy.s4.body' },
  { title: 'privacy.s5.title', body: 'privacy.s5.body' },
  { title: 'privacy.s6.title', body: 'privacy.s6.body' },
  { title: 'privacy.s7.title', body: 'privacy.s7.body' },
];

@Component({
  selector: 'app-privacy',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LegalDocumentComponent],
  template: `
    <app-legal-document
      title="privacy.title"
      updated="privacy.updated"
      intro="privacy.intro"
      [sections]="sections"
      [contact]="{ title: 'privacy.contact.title', body: 'privacy.contact.body' }"
    />
  `,
})
export class PrivacyComponent {
  protected readonly sections = SECTIONS;
}
