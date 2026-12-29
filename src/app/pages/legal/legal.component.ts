import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  DocumentSection,
  LegalDocumentComponent,
} from '../../components/legal-document/legal-document.component';

const SECTIONS: readonly DocumentSection[] = [
  { title: 'legal.editor.title', body: 'legal.editor.body' },
  { title: 'legal.host.title', body: 'legal.host.body' },
  { title: 'legal.ip.title', body: 'legal.ip.body' },
  { title: 'legal.law.title', body: 'legal.law.body' },
];

@Component({
  selector: 'app-legal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LegalDocumentComponent],
  template: `<app-legal-document title="legal.title" [sections]="sections" />`,
})
export class LegalComponent {
  protected readonly sections = SECTIONS;
}
