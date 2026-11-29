import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LegalLayoutComponent } from '../../shared/legal-layout/legal-layout.component';

/** Conditions générales d'utilisation (`/terms-of-service`). */
@Component({
  selector: 'app-terms-of-service',
  imports: [LegalLayoutComponent, RouterLink],
  template: `
    <app-legal-layout heading="Conditions générales d'utilisation" updated="29 novembre 2026">
      <h2>1. Objet</h2>
      <p>
        Les présentes conditions générales d'utilisation (CGU) régissent l'usage de Wakfu Companion
        : un overlay de bureau gratuit pour Windows et Linux (ci-après « l'overlay »), développé à
        titre personnel et non lucratif, sans lien avec Ankama, publié sous licence MIT dans le
        dépôt GitHub
        <a href="https://github.com/Oumbra/wakfu-companion-overlay" target="_blank" rel="noopener"
          >Wakfu Companion Overlay</a
        >, et le site wakfu-companion.com qui le présente et le distribue. En utilisant l'overlay ou
        le site, vous acceptez les présentes CGU ainsi que la
        <a routerLink="/privacy-policy">politique de confidentialité</a>.
      </p>

      <h2>2. Description du service et position vis-à-vis d'Ankama</h2>
      <p>
        L'overlay est un outil passif : il lit, sur votre ordinateur, le fichier texte
        (<code>wakfu.log</code>) que le client officiel du jeu écrit déjà sur votre disque, et
        affiche ce qu'il en tire par-dessus la fenêtre du jeu. Il ne se connecte jamais aux serveurs
        d'Ankama, ne lit ni la mémoire du client ni ses autres fichiers, n'en modifie aucun et ne
        joue jamais à votre place. Aucun bot, macro ou automatisation n'y est intégré.
      </p>
      <p>
        Deux fonctions optionnelles vont toutefois plus loin que la seule lecture du fichier : les
        raccourcis « Inviter » et « Suivre », ainsi que la réponse à une alerte de chat, tapent à
        votre place une commande dans le chat du jeu (une frappe clavier simulée, que vous
        déclenchez vous-même à chaque fois) ; la notification de tour (Windows, désactivée par
        défaut) lit l'image de la fenêtre du jeu pendant un combat pour y reconnaître le nom de
        votre personnage. Rien de tout cela ne quitte votre ordinateur.
      </p>
      <p>
        Les conditions générales d'utilisation d'Ankama interdisent notamment l'usage de bots, de
        logiciels d'automatisation et de tout programme non autorisé s'exécutant avec le jeu, la
        modification des fichiers du jeu et l'usage de tout moyen de connexion aux jeux non proposé
        ou accepté par Ankama. Nous estimons que la lecture locale d'un fichier déjà produit par le
        jeu, sans connexion ni modification de celui-ci, se distingue de ces pratiques ; les deux
        fonctions optionnelles décrites ci-dessus s'en rapprochent davantage, et vous restez libre
        de ne pas les utiliser. Cette appréciation nous appartient et ne constitue ni une
        autorisation d'Ankama, ni un engagement de notre part sur la conformité de votre usage.
        C'est votre compte de jeu qui est en jeu, pas le nôtre : il vous appartient de consulter par
        vous-même les conditions générales d'utilisation actuelles d'Ankama (wakfu.com) et de vous
        assurer que votre usage de Wakfu Companion y reste conforme.
      </p>

      <h2>3. Absence de garantie sur les données affichées</h2>
      <p>
        Les statistiques, noms d'objets ou de monstres, images et autres informations affichées
        proviennent de l'analyse du fichier <code>wakfu.log</code> et d'un référentiel de données de
        jeu embarqué dans l'overlay ; elles peuvent contenir des erreurs ou des approximations,
        notamment après une mise à jour du jeu. Elles sont fournies à titre purement informatif,
        sans garantie d'exactitude, d'exhaustivité ou de fiabilité.
      </p>
      <p>
        Ce référentiel a deux origines. Les objets et recettes sont issus des données qu'Ankama met
        à disposition des développeurs sous la Licence d'utilisation de données WAKFU, pour un usage
        personnel et non commercial. Les monstres, familles de monstres, donjons et tables de butin,
        qu'Ankama ne publie pas sous cette licence, ont été constitués par nos soins à partir des
        informations publiques du jeu lui-même, principalement son encyclopédie intégrée. L'ensemble
        de ces données, comme les images du jeu affichées, reste la propriété d'Ankama et est
        corrigé ou retiré sur simple demande de sa part (voir les
        <a routerLink="/legal-notice">mentions légales</a>).
      </p>
      <p>
        Votre historique (combats, achats, échanges, extractions de pacte) est conservé par
        l'overlay sur votre seul ordinateur. Il reproduit des informations de jeu dont les
        conditions générales d'utilisation d'Ankama lui réservent la propriété : il est destiné à
        votre seul usage.
      </p>

      <h2>4. Limitation de responsabilité</h2>
      <p>
        Wakfu Companion est fourni « en l'état », sans garantie d'aucune sorte. Dans la limite
        permise par la loi applicable, nous ne pourrons être tenus responsables d'un dommage direct
        ou indirect résultant de l'utilisation ou de l'impossibilité d'utiliser l'overlay ou le
        site, d'une donnée erronée affichée, d'une perte de données conservées sur votre ordinateur,
        ou d'une conséquence de votre usage sur votre compte de jeu (voir section 2).
      </p>

      <h2>5. Disponibilité et évolution du service</h2>
      <p>
        Wakfu Companion est un projet personnel bénévole, développé sur son temps libre. Nous nous
        réservons le droit de modifier ou d'arrêter à tout moment l'overlay, sa distribution ou le
        site, sans préavis ni obligation de maintien. L'overlay vérifie à chaque lancement s'il
        existe une nouvelle version et l'installe au démarrage suivant. Son code source est publié
        sous licence MIT, qui en régit la copie et la modification.
      </p>
      <p>
        L'ancienne version du site, qui proposait des comptes et conservait votre historique en
        ligne, a fermé. Jusqu'à la fin de la période de récupération (janvier 2027), le titulaire
        d'un compte peut encore récupérer son historique dans l'overlay (bouton « Récupérer mon
        historique en ligne » de l'onglet « À propos » des options). Le service en ligne est ensuite
        arrêté et les comptes sont supprimés, avec toutes leurs données (voir la politique de
        confidentialité).
      </p>

      <h2>6. Droit applicable et contact</h2>
      <p>
        Les présentes CGU sont soumises au droit français. Pour toute question, écrivez à
        <a href="mailto:contact@wakfu-companion.com">contact&#64;wakfu-companion.com</a>.
      </p>
    </app-legal-layout>
  `,
})
export class TermsOfServiceComponent {}
