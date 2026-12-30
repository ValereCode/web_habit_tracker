import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Habit Ribbon — Ta routine, ton empire',
  },
  {
    path: 'confidentialite',
    loadComponent: () =>
      import('./pages/privacy/privacy.component').then((m) => m.PrivacyComponent),
    title: 'Confidentialité — Habit Ribbon',
  },
  {
    path: 'conditions-utilisation',
    loadComponent: () =>
      import('./pages/terms/terms.component').then((m) => m.TermsComponent),
    title: "Conditions d'utilisation — Habit Ribbon",
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact.component').then((m) => m.ContactComponent),
    title: 'Contact — Habit Ribbon',
  },
  {
    path: 'mentions-legales',
    loadComponent: () =>
      import('./pages/legal/legal.component').then((m) => m.LegalComponent),
    title: 'Mentions légales — Habit Ribbon',
  },
  { path: '**', redirectTo: '' },
];
