import { Component, computed, input, signal } from '@angular/core';
import { ToggleGroupComponent } from '../toggle-group/toggle-group.component';

/**
 * Zone d'un panneau sur la capture, en pourcentage de sa largeur et de sa hauteur. `id` relie les
 * zones d'une disposition à l'autre : le cadre d'un même panneau glisse vers sa nouvelle place.
 */
export interface LayoutBox {
  id: string;
  /** Numéro de la pastille, le même que dans la légende du haut de page. */
  n: number;
  /** Couleur du cadre et de la pastille (ex. `var(--leaf)`). */
  color: string;
  /** Nom du panneau et précision, affichés dans la légende. */
  label: string;
  detail: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Une disposition : capture plein écran et emplacement des panneaux mis en évidence. */
export interface LayoutShot {
  id: string;
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  boxes: readonly LayoutBox[];
  /** Phrase sous la capture. */
  caption: string;
}

/**
 * Plusieurs dispositions du même écran de jeu : la bascule change la capture et le cadre de chaque
 * panneau, avec sa pastille numérotée (`.hud-pin`), glisse de son ancienne place à la nouvelle
 * (transition CSS, coupée si l'utilisateur réduit les animations). La légende (`.hud-legend`)
 * reprend les numéros et couleurs.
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
          @for (box of current().boxes; track box.id) {
            <span
              class="box"
              aria-hidden="true"
              [class.end]="box.x + box.width > 85"
              [style.--c]="box.color"
              [style.left.%]="box.x"
              [style.top.%]="box.y"
              [style.width.%]="box.width"
              [style.height.%]="box.height"
              ><span class="hud-pin">{{ box.n }}</span></span
            >
          }
        </div>
      </div>
      <figcaption>
        <span class="caption" aria-live="polite">{{ current().caption }}</span>
        <span class="hud-legend">
          @for (box of current().boxes; track box.id) {
            <span [style.--c]="box.color">
              <i>{{ box.n }}</i><span
                ><b>{{ box.label }}</b
                >{{ box.detail }}</span
              >
            </span>
          }
        </span>
      </figcaption>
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
      border: 2px solid var(--c);
      border-radius: 3px;
      background: color-mix(in srgb, var(--c) 10%, transparent);
      box-shadow: 0 0 14px color-mix(in srgb, var(--c) 70%, transparent);
      transition:
        left 0.6s cubic-bezier(0.65, 0, 0.35, 1),
        top 0.6s cubic-bezier(0.65, 0, 0.35, 1),
        width 0.6s,
        height 0.6s;
      pointer-events: none;
    }
    /* Pastille contre le bord du cadre, côté écran libre. */
    .box .hud-pin {
      left: calc(100% + 8px);
      top: 14px;
    }
    .box.end .hud-pin {
      left: auto;
      right: calc(100% + 8px);
    }
    figcaption {
      display: grid;
      gap: 14px;
    }
    .caption {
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
