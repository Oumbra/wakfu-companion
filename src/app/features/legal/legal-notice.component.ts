import { Component } from '@angular/core';
import { LegalLayoutComponent } from '../../shared/legal-layout/legal-layout.component';

/** Mentions légales (`/legal-notice`). */
@Component({
  selector: 'app-legal-notice',
  imports: [LegalLayoutComponent],
  template: `
    <app-legal-layout heading="Mentions légales" updated="29 novembre 2026">
      <h2>1. Éditeur</h2>
      <p>
        Oumbra, développeur indépendant — projet personnel à but non lucratif. Contact :
        <a href="mailto:contact@wakfu-companion.com">contact&#64;wakfu-companion.com</a>
      </p>

      <h2>2. Hébergement et distribution</h2>
      <p>
        Le site wakfu-companion.com, qui présente l'overlay et en relaie le téléchargement, est
        hébergé par <b>Cloudflare, Inc.</b> (101 Townsend Street, San Francisco, CA 94107,
        États-Unis).
      </p>
      <p>
        L'overlay et ses mises à jour sont publiés sur <b>GitHub</b>, service de GitHub, Inc. (88
        Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis), dans les Releases du dépôt
        public
        <a href="https://github.com/Oumbra/wakfu-companion-overlay" target="_blank" rel="noopener"
          >Wakfu Companion Overlay</a
        >. Les images du jeu affichées par l'overlay proviennent du projet communautaire
        <a href="https://github.com/Vertylo/wakassets" target="_blank" rel="noopener">wakassets</a>
        et, pour celles que ce projet ne fournit pas, du
        <a
          href="https://github.com/Oumbra/wakfu-companion-overlay/tree/main/cdn"
          target="_blank"
          rel="noopener"
          >CDN de l'overlay</a
        >, tous deux hébergés par GitHub Pages.
      </p>
      <p>
        Jusqu'à la fin de la période de récupération de l'historique (janvier 2027), les données des
        comptes créés sur l'ancienne version du site restent stockées dans une base PostgreSQL gérée
        par Databricks, Inc., exploitant du service Neon (160 Spear Street, Suite 1300, San
        Francisco, CA 94105, États-Unis), sur des serveurs situés au Royaume-Uni (région de
        Londres). Cette base est ensuite supprimée (voir la politique de confidentialité).
      </p>
      <p>
        Ces prestataires peuvent journaliser des informations techniques standard (adresse IP,
        user-agent) selon leurs propres politiques.
      </p>

      <h2>3. Propriété intellectuelle</h2>
      <p>
        « Wakfu » et l'ensemble des éléments du jeu (noms, images, univers) sont la propriété
        d'Ankama Games. Wakfu Companion n'est ni édité, ni hébergé, ni approuvé par Ankama et
        n'entretient aucun lien avec cette société.
      </p>
      <p>
        Les captures d'écran de cette page montrent le jeu avec l'overlay. L'overlay embarque des
        éléments d'interface, des icônes de sorts et des portraits de classe issus du jeu, et
        affiche les icônes d'objets et de monstres et les illustrations de donjons du projet
        communautaire wakassets et du CDN de l'overlay, qui publie les images manquantes à
        wakassets. Tous ces éléments restent la propriété d'Ankama Games et ne servent qu'à
        reproduire l'apparence du jeu, à titre purement illustratif et non commercial. Tout contenu
        appartenant à Ankama est retiré sur simple demande de sa part, adressée à l'adresse de
        contact ci-dessous.
      </p>

      <h2>4. Code source</h2>
      <p>
        Le code de l'overlay est publié sous licence MIT dans le dépôt GitHub
        <a href="https://github.com/Oumbra/wakfu-companion-overlay" target="_blank" rel="noopener"
          >Wakfu Companion Overlay</a
        >, celui du site dans le dépôt
        <a href="https://github.com/Oumbra/wakfu-companion" target="_blank" rel="noopener"
          >Wakfu Companion</a
        >.
      </p>

      <h2>5. Contact</h2>
      <p>
        Pour toute question relative à ces mentions légales, écrivez à
        <a href="mailto:contact@wakfu-companion.com">contact&#64;wakfu-companion.com</a> ou ouvrez
        une
        <a
          href="https://github.com/Oumbra/wakfu-companion-overlay/issues"
          target="_blank"
          rel="noopener"
          >issue sur GitHub</a
        >.
      </p>
    </app-legal-layout>
  `,
})
export class LegalNoticeComponent {}
