import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PrivacyCommitmentsComponent } from '../privacy-commitments/privacy-commitments.component';

/** Pied de page de toutes les pages : liens légaux, mention Ankama, engagements de vie privée. */
@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, PrivacyCommitmentsComponent],
  template: `
    <footer class="site-footer">
      <div class="in">
        <div class="left">
          <nav class="links" aria-label="Pages légales">
            <a routerLink="/legal-notice">Mentions légales</a>
            <a routerLink="/privacy-policy">Politique de confidentialité</a>
            <a routerLink="/terms-of-service">Conditions d'utilisation</a>
          </nav>
          <span class="copy"
            >WAKFU MMORPG : © 2012-{{ year }} Ankama Studio. Tous droits réservés. WAKFU et ANKAMA
            sont des marques ou des marques déposées d'Ankama en France et/ou dans d'autres pays.<br />Le
            site WAKFU-COMPANION est un site non-officiel sans aucun lien avec Ankama.</span
          >
        </div>
        <app-privacy-commitments />
      </div>
    </footer>
  `,
  styles: `
    .site-footer {
      display: flex;
      justify-content: center;
      background: #181818;
      border-top: 1px solid #333;
    }
    .in {
      width: 100%;
      max-width: 1320px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 15px;
      padding-block: 10px;
      padding-left: max(20px, env(safe-area-inset-left, 0px));
      padding-right: max(20px, env(safe-area-inset-right, 0px));
      font-family:
        system-ui,
        -apple-system,
        'Segoe UI',
        Roboto,
        sans-serif;
      font-size: 0.68rem;
      line-height: 1.5;
      color: #888;
    }
    .left {
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
      padding-right: 15px;
      border-right: 1px solid #333;
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
    }
    .links a {
      color: #e0e0e0;
      font-weight: 600;
      font-size: 0.7rem;
      white-space: nowrap;
      text-decoration: none;
    }
    .links a:hover {
      color: #00d2ff;
    }
    @media (max-width: 900px) {
      .in {
        flex-direction: column;
        padding-block: 8px;
      }
      .left {
        padding-right: 0;
        border-right: 0;
      }
    }
  `,
})
export class SiteFooterComponent {
  protected readonly year = new Date().getFullYear();
}
