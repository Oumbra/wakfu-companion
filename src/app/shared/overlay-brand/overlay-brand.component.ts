import { Component } from '@angular/core';
import { APP_LOGO } from '../../core/data/site-assets.data';

/**
 * Marque « Wakfu Companion Overlay beta », identique à l'en-tête de l'overlay : logo violet,
 * « WAKFU COMPANION » en accent, « OVERLAY » en italique atténué, « beta » en exposant.
 * Décorative ; taille via `--brand-size` posée sur la balise (16 px par défaut).
 */
@Component({
  selector: 'app-overlay-brand',
  template: `<img [src]="logo" alt="" width="32" height="32" /><span class="name"
      >Wakfu Companion</span
    ><span class="product">Overlay</span><span class="beta">beta</span>`,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 0.45em;
      font-family: 'Ubuntu', system-ui, sans-serif;
      font-size: var(--brand-size, 16px);
      letter-spacing: 1px;
      text-transform: uppercase;
      white-space: nowrap;
      line-height: 1;
    }
    img {
      width: 2em;
      height: 2em;
      object-fit: contain;
      margin-right: 0.2em;
    }
    .name {
      color: #00d2ff;
      font-weight: 700;
    }
    .product {
      color: #6b7580;
      font-style: italic;
      font-weight: 400;
    }
    .beta {
      color: #b4bcc5;
      font-style: italic;
      text-transform: none;
      letter-spacing: 0;
      font-size: 0.62em;
      align-self: flex-start;
      margin-left: 0.1em;
      margin-top: -0.2em;
    }
  `,
})
export class OverlayBrandComponent {
  protected readonly logo = APP_LOGO;
}
