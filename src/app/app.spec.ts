import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { LanguageService } from './core/i18n/language.service';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection(), provideRouter(routes)],
    }).compileComponents();
  });

  it('links to the terms of use from the footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const link = (fixture.nativeElement as HTMLElement).querySelector(
      'footer a[href="/conditions-utilisation"]',
    );

    expect(link?.textContent).toContain('Conditions d’utilisation');
  });

  it('shows the twelve sections of the terms, in both languages', async () => {
    const harness = await RouterTestingHarness.create('/conditions-utilisation');
    const page = harness.routeNativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain('Conditions d’utilisation');
    expect(page.querySelectorAll('section').length).toBe(12);

    TestBed.inject(LanguageService).setLang('en');
    await harness.fixture.whenStable();

    expect(page.querySelector('h1')?.textContent).toContain('Terms of use');
  });

  it('makes the streak grow when today is checked', async () => {
    const harness = await RouterTestingHarness.create('/');
    const page = harness.routeNativeElement as HTMLElement;
    const row = page.querySelectorAll('app-hero-section .row')[2];
    const circle = row.querySelector<HTMLButtonElement>('[role="checkbox"]');
    expect(circle?.getAttribute('aria-checked')).toBe('false');
    expect(row.textContent).toContain('3 jours');

    circle?.click();
    await harness.fixture.whenStable();

    expect(circle?.getAttribute('aria-checked')).toBe('true');
    expect(row.textContent).toContain('4 jours');
  });
});
