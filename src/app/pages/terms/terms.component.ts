import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  DocumentSection,
  LegalDocumentComponent,
} from '../../components/legal-document/legal-document.component';

const SECTIONS: readonly DocumentSection[] = [
  { title: 'terms.s1.title', body: 'terms.s1.body' },
  { title: 'terms.s2.title', body: 'terms.s2.body' },
  {
    title: 'terms.s3.title',
    body: 'terms.s3.body',
    points: ['terms.s3.point1', 'terms.s3.point2', 'terms.s3.point3'],
  },
  {
    title: 'terms.s4.title',
    body: 'terms.s4.body',
    points: ['terms.s4.point1', 'terms.s4.point2', 'terms.s4.point3'],
  },
  { title: 'terms.s5.title', body: 'terms.s5.body' },
  { title: 'terms.s6.title', body: 'terms.s6.body' },
  { title: 'terms.s7.title', body: 'terms.s7.body' },
  { title: 'terms.s8.title', body: 'terms.s8.body' },
  { title: 'terms.s9.title', body: 'terms.s9.body' },
  { title: 'terms.s10.title', body: 'terms.s10.body' },
  { title: 'terms.s11.title', body: 'terms.s11.body' },
  { title: 'terms.s12.title', body: 'terms.s12.body' },
];

@Component({
  selector: 'app-terms',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LegalDocumentComponent],
  template: `
    <app-legal-document
      title="terms.title"
      updated="terms.updated"
      intro="terms.intro"
      [sections]="sections"
      [contact]="{ title: 'terms.contact.title', body: 'terms.contact.body' }"
    />
  `,
})
export class TermsComponent {
  protected readonly sections = SECTIONS;
}
