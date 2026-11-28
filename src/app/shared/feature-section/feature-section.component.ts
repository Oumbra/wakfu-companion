import { Component, input } from '@angular/core';

/** Point fort d'une rubrique : intitulé en gras, puis détail atténué. */
export interface FeatureSpec {
  title: string;
  text: string;
}

/**
 * Rubrique de la page d'accueil : texte (étiquette, titre dont la fin prend la teinte de la
 * rubrique, paragraphe, points forts) à côté d'un visuel projeté. `hue` colore titre, puces et
 * halo de fond ; `alt` place le visuel à gauche sur grand écran et le halo à gauche.
 *
 * Contenus projetés : le visuel (contenu par défaut) et un complément sous le texte
 * (attribut `copy-extra`, ex. carte d'alerte ou onglets).
 */
@Component({
  selector: 'app-feature-section',
  template: `
    <section class="rub" [class.alt]="alt()" [id]="sectionId()" [style.--hue]="hue()">
      <div class="wrap">
        <div class="copy">
          <span class="eyebrow">{{ eyebrow() }}</span>
          <h2>
            {{ title() }} <span>{{ titleAccent() }}</span>
          </h2>
          <p>{{ text() }}</p>
          @if (specs().length) {
            <ul class="specs">
              @for (spec of specs(); track spec.title) {
                <li>
                  <div>
                    <b>{{ spec.title }}</b><span>{{ spec.text }}</span>
                  </div>
                </li>
              }
            </ul>
          }
          <ng-content select="[copy-extra]" />
        </div>
        <ng-content />
      </div>
    </section>
  `,
  styleUrl: './feature-section.component.css',
})
export class FeatureSectionComponent {
  readonly sectionId = input.required<string>();
  readonly hue = input.required<string>();
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly titleAccent = input.required<string>();
  readonly text = input.required<string>();
  readonly specs = input<readonly FeatureSpec[]>([]);
  readonly alt = input(false);
}
