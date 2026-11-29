import { Component, computed, input, signal } from '@angular/core';
import { ToggleGroupComponent } from '../toggle-group/toggle-group.component';

/**
 * Zone d'un panneau sur la capture, en pourcentage de sa largeur et de sa hauteur. `id` relie les
 * zones d'une disposition à l'autre : le cadre d'un même panneau glisse vers sa nouvelle place.
 */
export interface LayoutBox {
  id: string;
  /** Nom du panneau, affiché en étiquette contre le cadre. */
  label: string;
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
 * panneau glisse de son ancienne place à la nouvelle (transition CSS, coupée si l'utilisateur
 * réduit les animations). L'étiquette passe sous le cadre quand il touche le haut de la capture.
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
          @for (box of boxes(); track box.id) {
            <span
              class="box"
              aria-hidden="true"
              [class.below]="box.y < 12"
              [class.end]="box.x > 70"
              [style.left.%]="box.x"
              [style.top.%]="box.y"
              [style.width.%]="box.width"
              [style.height.%]="box.height"
              ><span class="tag">{{ box.label }}</span></span
            >
          }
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
      background: color-mix(in srgb, var(--hue) 10%, transparent);
      box-shadow:
        0 0 16px var(--hue),
        inset 0 0 12px color-mix(in srgb, var(--hue) 35%, transparent);
      transition:
        left 0.6s cubic-bezier(0.65, 0, 0.35, 1),
        top 0.6s cubic-bezier(0.65, 0, 0.35, 1),
        width 0.6s,
        height 0.6s;
      pointer-events: none;
    }
    .tag {
      position: absolute;
      left: -2px;
      bottom: calc(100% + 4px);
      padding: 2px 7px;
      background: var(--hue);
      color: var(--void);
      font-family: var(--f-mono);
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      white-space: nowrap;
    }
    .below .tag {
      bottom: auto;
      top: calc(100% + 4px);
    }
    .end .tag {
      left: auto;
      right: -2px;
    }
    figcaption {
      font-size: 0.9rem;
      color: var(--muted);
    }
    @media (max-width: 560px) {
      .tag {
        font-size: 9px;
        padding: 1px 4px;
      }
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
  protected readonly boxes = computed(() => this.current().boxes);
}
