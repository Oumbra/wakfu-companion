import { Component, computed, input } from '@angular/core';

/** Zone encadrée dans l'image de contexte, en pourcentage de sa largeur et de sa hauteur. */
export interface ZoomArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Loupe : une capture de contexte assombrie où une zone est encadrée à la teinte `--hue`, puis
 * l'agrandissement de cette zone, posé en chevauchement sous le contexte.
 */
@Component({
  selector: 'app-image-zoom',
  template: `
    <div class="ctx">
      <img
        [src]="contextSrc()"
        alt=""
        [attr.width]="contextWidth()"
        [attr.height]="contextHeight()"
        loading="lazy"
      />
      <span class="box" [style]="boxStyle()"></span>
    </div>
    <div class="lens">
      <img
        [src]="lensSrc()"
        [alt]="lensAlt()"
        [attr.width]="lensWidth()"
        [attr.height]="lensHeight()"
        [style.width.px]="lensWidth()"
        loading="lazy"
      />
    </div>
  `,
  styles: `
    :host {
      display: grid;
      width: 100%;
    }
    .ctx {
      position: relative;
      overflow: hidden;
      border: 1px solid #263140;
    }
    .ctx img {
      width: 100%;
      height: auto;
      filter: saturate(0.75) brightness(0.8);
    }
    .box {
      position: absolute;
      border: 2px solid var(--hue);
      box-shadow:
        0 0 0 2000px rgba(7, 9, 13, 0.5),
        0 0 16px var(--hue);
    }
    .lens {
      justify-self: center;
      margin-top: -6%;
      position: relative;
      padding: 6px;
      background: var(--void);
      border: 1px solid var(--hue);
      box-shadow:
        0 18px 40px rgba(0, 0, 0, 0.6),
        0 0 24px color-mix(in srgb, var(--hue) 35%, transparent);
      max-width: 100%;
    }
    .lens img {
      max-width: 100%;
      height: auto;
    }
  `,
})
export class ImageZoomComponent {
  readonly contextSrc = input.required<string>();
  readonly contextWidth = input.required<number>();
  readonly contextHeight = input.required<number>();
  readonly area = input.required<ZoomArea>();
  readonly lensSrc = input.required<string>();
  readonly lensAlt = input.required<string>();
  readonly lensWidth = input.required<number>();
  readonly lensHeight = input.required<number>();

  protected readonly boxStyle = computed(() => {
    const { x, y, width, height } = this.area();
    return { left: `${x}%`, top: `${y}%`, width: `${width}%`, height: `${height}%` };
  });
}
