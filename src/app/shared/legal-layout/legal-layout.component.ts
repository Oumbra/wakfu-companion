import { Component, input } from '@angular/core';
import { SiteFooterComponent } from '../site-footer/site-footer.component';
import { SiteHeaderComponent } from '../site-header/site-header.component';

/**
 * Mise en page des pages légales : en-tête du site, titre, date de mise à jour, texte projeté
 * (titres `h2`/`h3`, paragraphes, listes), pied de page.
 */
@Component({
  selector: 'app-legal-layout',
  imports: [SiteFooterComponent, SiteHeaderComponent],
  template: `
    <app-site-header />
    <main class="legal">
      <div class="wrap">
        <article>
          <span class="eyebrow">Informations légales</span>
          <h1>{{ heading() }}</h1>
          <p class="updated">Dernière mise à jour : {{ updated() }}</p>
          <ng-content />
        </article>
      </div>
    </main>
    <app-site-footer />
  `,
  styleUrl: './legal-layout.component.css',
})
export class LegalLayoutComponent {
  readonly heading = input.required<string>();
  /** Date de dernière mise à jour, en toutes lettres (« 29 novembre 2026 »). */
  readonly updated = input.required<string>();
}
