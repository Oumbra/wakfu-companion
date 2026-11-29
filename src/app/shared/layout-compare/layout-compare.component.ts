import { Component, computed, input, signal } from '@angular/core';
import { ToggleGroupComponent } from '../toggle-group/toggle-group.component';

/** Zone d'un panneau sur la capture, en pourcentage de sa largeur et de sa hauteur. */
export interface LayoutBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Une disposition : capture plein écran et emplacement du panneau mis en évidence. */
export interface LayoutShot {
  id: string;
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  box: LayoutBox;
  /** Phrase sous la capture. */
  caption: string;
}

/**
 * Deux dispositions (ou plus) du même écran de jeu : la bascule change la capture et le cadre qui
 * entoure le panneau déplacé glisse de son ancienne place à la nouvelle (transition CSS, coupée si
 * l'utilisateur réduit les animations).
 */
@Component({
  selector: 'app-layout-compare',
  imports: [ToggleGroupComponent],
  template: `
    <app-toggle-group
      variant="pill"
      [ariaLabel]="ariaLabel()"
      [options]="layouts()"
      [value]="current().id"
      (valueChange)="selected.set($event)"
    />
    <figure>
      <div class="screen hud-frame">
        <div class="shot">
          @for (layout of layouts(); track layout.id) {
            <img
              [src]="layout.src"
              [alt]="layout.alt"
              [attr.width]="layout.width"
              [attr.height]="layout.height"
              [class.on]="layout.id === current().id"
              [attr.aria-hidden]="layout.id === current().id ? null : 'true'"
              loading="lazy"
            />
          }
          <span
            class="box"
            aria-hidden="true"
            [style.left.%]="current().box.x"
            [style.top.%]="current().box.y"
            [style.width.%]="current().box.width"
            [style.height.%]="current().box.height"
          ></span>
        </div>
      </div>
      <figcaption aria-live="polite">{{ current().caption }}</figcaption>
    </figure>
  `,
  styles: `
    :host {
      display: grid;
      gap: 18px;
      justify-items: start;
    }
    figure {
      margin: 0;
      width: 100%;
      display: grid;
      gap: 12px;
    }
    .shot {
      position: relative;
      display: grid;
      overflow: hidden;
    }
    .shot img {
      grid-area: 1 / 1;
      width: 100%;
      opacity: 0;
      transition: opacity 0.35s;
    }
    .shot img.on {
      opacity: 1;
    }
    .box {
      position: absolute;
      border: 2px solid var(--hue);
      box-shadow:
        0 0 0 9999px rgba(7, 9, 13, 0.35),
        0 0 16px var(--hue);
      transition:
        left 0.6s cubic-bezier(0.65, 0, 0.35, 1),
        top 0.6s cubic-bezier(0.65, 0, 0.35, 1),
        width 0.6s,
        height 0.6s;
      pointer-events: none;
    }
    figcaption {
      font-size: 0.9rem;
      color: var(--muted);
    }
    @media (prefers-reduced-motion: reduce) {
      .shot img,
      .box {
        transition: none;
      }
    }
  `,
})
export class LayoutCompareComponent {
  readonly layouts = input.required<readonly LayoutShot[]>();
  readonly ariaLabel = input('Disposition affichée');
  protected readonly selected = signal<string | null>(null);
  protected readonly current = computed(
    () => this.layouts().find((layout) => layout.id === this.selected()) ?? this.layouts()[0],
  );
}
