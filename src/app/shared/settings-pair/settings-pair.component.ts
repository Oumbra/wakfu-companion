import { Component, computed, input, signal } from '@angular/core';
import { ToggleGroupComponent } from '../toggle-group/toggle-group.component';

/** Une capture : source, texte alternatif et dimensions intrinsèques (ratio réservé). */
export interface PairShot {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Zone mise en avant sur la capture, en pourcentage de sa largeur et de sa hauteur. */
  highlight?: { x: number; y: number; width: number; height: number };
}

/** Onglet d'une comparaison : ce qu'on voit (`result`) et le réglage qui le pilote (`setting`). */
export interface SettingsPairTab {
  id: string;
  label: string;
  /** Couleur du cadre de mise en avant (ex. `var(--leaf)`) ; à défaut, la teinte `--hue`. */
  color?: string;
  /** Phrase affichée sous les onglets. */
  text: string;
  /**
   * Ce que l'overlay affiche, et son intitulé (ex. « En jeu », « Dans l'historique »). Sans
   * résultat (réglage sans effet visible, comme un raccourci), l'onglet des options est seul.
   */
  resultLabel?: string;
  result?: PairShot;
  setting: PairShot;
}

/**
 * Comparaison « résultat ↔ réglage », onglet par onglet : à gauche ce que l'overlay affiche, à
 * droite l'onglet des options qui le règle. Les onglets sont des puces (`app-toggle-group`) ; sur
 * petit écran, les deux captures s'empilent. Un onglet sans résultat montre l'onglet des options
 * seul, centré. La zone des options concernée est encadrée et le reste de la capture assombri.
 */
@Component({
  selector: 'app-settings-pair',
  imports: [ToggleGroupComponent],
  template: `
    <div class="head">
      <app-toggle-group
        variant="chips"
        [ariaLabel]="ariaLabel()"
        [options]="tabs()"
        [value]="current().id"
        (valueChange)="selected.set($event)"
      />
      <p class="text" aria-live="polite">{{ current().text }}</p>
    </div>
    <div
      class="pair"
      [class.solo]="!current().result"
      [style.--c]="current().color ?? 'var(--hue)'"
    >
      @if (current().result; as result) {
        <figure class="result">
          <figcaption>{{ current().resultLabel }}</figcaption>
          <div class="shot-dark">
            <img
              [src]="result.src"
              [alt]="result.alt"
              [attr.width]="result.width"
              [attr.height]="result.height"
              loading="lazy"
            />
          </div>
        </figure>
        <span class="link" aria-hidden="true"></span>
      }
      <figure class="setting">
        <figcaption>Dans les options</figcaption>
        <div class="frame">
          <img
            [src]="current().setting.src"
            [alt]="current().setting.alt"
            [attr.width]="current().setting.width"
            [attr.height]="current().setting.height"
            loading="lazy"
          />
          @if (current().setting.highlight; as zone) {
            <span
              class="zone"
              aria-hidden="true"
              [style.left.%]="zone.x"
              [style.top.%]="zone.y"
              [style.width.%]="zone.width"
              [style.height.%]="zone.height"
            ></span>
          }
        </div>
      </figure>
    </div>
  `,
  styles: `
    :host {
      display: grid;
      gap: 28px;
    }
    .text {
      margin-top: 14px;
      min-height: 3.2em;
      color: #c9d3de;
      font-size: 0.95rem;
      max-width: 64ch;
    }
    /* Le trait occupe la colonne du milieu ; chaque capture se colle à lui, à la même distance
       des deux côtés, quelle que soit sa largeur. */
    .pair {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 56px minmax(0, 1fr);
      align-items: center;
      column-gap: 28px;
    }
    .pair > .result {
      justify-self: end;
    }
    .pair > .setting {
      justify-self: start;
    }
    .pair.solo {
      grid-template-columns: minmax(0, 1fr);
    }
    .pair.solo > .setting {
      justify-self: center;
    }
    figure {
      margin: 0;
      display: grid;
      gap: 10px;
      justify-items: center;
      min-width: 0;
    }
    figcaption {
      font-family: var(--f-mono);
      font-size: 11.5px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--c);
    }
    .result .shot-dark {
      max-width: 100%;
    }
    .result img {
      display: block;
      max-width: 100%;
      max-height: 460px;
      width: auto;
      object-fit: contain;
    }
    .setting .frame {
      position: relative;
      overflow: hidden;
      width: 460px;
      max-width: 100%;
    }
    .setting img {
      display: block;
      width: 100%;
    }
    /* Partie des options qui règle ce qu'on voit à gauche. */
    .zone {
      position: absolute;
      border: 2px solid var(--c);
      border-radius: 4px;
      background: color-mix(in srgb, var(--c) 8%, transparent);
      box-shadow:
        0 0 0 9999px rgba(7, 9, 13, 0.45),
        0 0 18px color-mix(in srgb, var(--c) 70%, transparent);
      pointer-events: none;
    }
    /* Trait qui relie le résultat au réglage. */
    .link {
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--c), transparent);
      position: relative;
    }
    .link::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      width: 10px;
      height: 10px;
      background: var(--c);
      transform: translate(-50%, -50%) rotate(45deg);
      box-shadow: 0 0 12px var(--c);
    }
    @media (max-width: 760px) {
      .pair {
        grid-template-columns: minmax(0, 1fr);
        gap: 22px;
      }
      .pair > .result,
      .pair > .setting {
        justify-self: center;
      }
      .link {
        width: 2px;
        height: 36px;
        justify-self: center;
        background: linear-gradient(180deg, transparent, var(--c), transparent);
      }
    }
  `,
})
export class SettingsPairComponent {
  readonly tabs = input.required<readonly SettingsPairTab[]>();
  readonly ariaLabel = input('Réglages affichés');
  protected readonly selected = signal<string | null>(null);
  protected readonly current = computed(
    () => this.tabs().find((tab) => tab.id === this.selected()) ?? this.tabs()[0],
  );
}
