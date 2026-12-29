import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** A badge hung from a ribbon once it is won, a dashed outline before. */
@Component({
  selector: 'app-medal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="medal" [class.medal--won]="isWon()">
      <span class="medal__ribbon" aria-hidden="true"></span>
      <span class="medal__disc" aria-hidden="true"><span>{{ icon() }}</span></span>
    </div>
    <p class="label" [class.label--won]="isWon()">{{ label() }}</p>
  `,
  styles: `
    :host {
      display: block;
      text-align: center;
    }

    .medal {
      display: grid;
      justify-items: center;
    }

    .medal__ribbon {
      width: 28px;
      height: 52px;
      border-inline: 2px dashed var(--control);
    }

    .medal__disc {
      display: grid;
      place-items: center;
      width: 80px;
      height: 80px;
      font-size: 2.1rem;
      line-height: 1;
      border: 2px dashed var(--control);
      border-radius: 50%;
    }

    .medal__disc > span {
      opacity: 0.4;
    }

    .medal--won .medal__ribbon {
      --edge: color-mix(in srgb, var(--accent), var(--ribbon-edge));

      height: 60px;
      margin-bottom: -8px;
      background:
        linear-gradient(var(--edge) 0 0) 3px 0 / 1px 100% no-repeat,
        linear-gradient(var(--edge) 0 0) calc(100% - 3px) 0 / 1px 100% no-repeat,
        var(--accent);
      border: 0;
    }

    .medal--won .medal__disc {
      z-index: 1;
      background: var(--surface);
      border: 6px solid var(--reward);
      box-shadow: 0 6px 20px color-mix(in srgb, var(--reward), transparent 65%);
    }

    .medal--won .medal__disc > span {
      opacity: 1;
    }

    .label {
      margin-top: var(--space-3);
    }

    .label--won {
      color: var(--text);
      font-weight: 500;
    }
  `,
})
export class MedalComponent {
  readonly icon = input.required<string>();
  readonly label = input.required<string>();
  readonly isWon = input(false);
}
