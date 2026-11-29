import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LegalLayoutComponent } from '../../shared/legal-layout/legal-layout.component';

/** Politique de confidentialité (`/privacy-policy`). */
@Component({
  selector: 'app-privacy-policy',
  imports: [LegalLayoutComponent, RouterLink],
  template: `
    <app-legal-layout heading="Politique de confidentialité" updated="29 novembre 2026">
      <h2>1. En résumé</h2>
      <p>
        Wakfu Companion est désormais un overlay de bureau, une application à installer sur votre
        ordinateur. Il <b>ne collecte aucune donnée</b> : pas de compte, pas de télémétrie, pas de
        rapport de plantage. Tout ce qu'il lit et enregistre reste sur votre ordinateur, et nous
        n'en détenons aucune copie.
      </p>
      <p>
        Le site wakfu-companion.com ne sert plus qu'à présenter l'overlay et à le télécharger, sans
        compte ni traceur. Jusqu'à la fin de la période de récupération (janvier 2027), il permet
        aussi au titulaire d'un compte créé sur l'ancienne version du site de récupérer son
        historique dans l'overlay (point 4) ; ces comptes sont ensuite supprimés.
      </p>

      <h2>2. L'overlay</h2>
      <h3>2.1 Ce qu'il lit</h3>
      <p>
        L'overlay lit un seul fichier : <code>wakfu.log</code>, que le client du jeu écrit sur votre
        disque. Il ne lit ni la mémoire du jeu ni ses autres fichiers, et ne contacte jamais les
        serveurs du jeu. Le contenu du chat sert aux alertes que vous configurez ; il n'est jamais
        envoyé ni écrit sur disque.
      </p>
      <p>
        L'option de notification de tour (Windows uniquement, désactivée par défaut) capture l'image
        de la fenêtre du jeu pendant vos combats pour y reconnaître le nom de votre personnage, par
        comparaison d'images, sur votre ordinateur et sans reconnaissance de texte. Ces captures ne
        sont jamais envoyées ni enregistrées ; seule une petite image du nom de vos personnages est
        conservée, tant que vous ne la supprimez pas.
      </p>

      <h3>2.2 Ce qu'il conserve sur votre ordinateur</h3>
      <p>
        Dans le dossier <code>%APPDATA%\\wakfu-companion-overlay</code> sous Windows, et dans
        <code>~/.config/wakfu-companion-overlay</code> et
        <code>~/.local/share/wakfu-companion-overlay</code> sous Linux :
      </p>
      <ul>
        <li>
          sa configuration : chemin du fichier <code>wakfu.log</code>, personnages, objets suivis,
          alertes, mots guettés dans le chat, raccourcis et préférences d'affichage ;
        </li>
        <li>
          votre historique (<code>history.sqlite3</code>) : combats, avec le nom, la classe et les
          dégâts, soins et sorts de chaque participant, alliés compris, donc potentiellement
          d'autres joueurs ; achats et ventes ; échanges, avec le nom du personnage avec qui vous
          avez échangé ; extractions de pacte ;
        </li>
        <li>
          les combats en cours, effacés à la fin du combat, ou au lancement suivant s'ils datent de
          plus de 24 heures ;
        </li>
        <li>le cache des images du jeu déjà téléchargées ;</li>
        <li>l'image du nom de vos personnages, si vous utilisez la notification de tour ;</li>
        <li>
          un journal technique conservé 14 jours, qui ne contient ni nom de personnage, ni nom
          d'autre joueur, ni contenu de chat — sauf si vous activez vous-même le « journal détaillé
          » pour diagnostiquer un problème : il reçoit alors le nom de vos personnages et le chemin
          du fichier.
        </li>
      </ul>
      <p>
        Sous Linux, le script d'installation place en plus le programme dans
        <code>~/.local/bin</code> et une entrée dans le menu des applications.
      </p>

      <h3>2.3 Ses connexions</h3>
      <p>L'overlay ne contacte que GitHub, service de GitHub, Inc. (États-Unis) :</p>
      <ul>
        <li>
          à chaque lancement, github.com, pour vérifier s'il existe une nouvelle version et la
          télécharger — sans transmettre d'identifiant ;
        </li>
        <li>
          pour afficher une image du jeu qu'il n'a pas encore en cache, le projet communautaire
          <a href="https://github.com/Vertylo/wakassets" target="_blank" rel="noopener"
            >wakassets</a
          >
          (vertylo.github.io) puis, à défaut, le
          <a
            href="https://github.com/Oumbra/wakfu-companion-overlay/tree/main/cdn"
            target="_blank"
            rel="noopener"
            >CDN de l'overlay</a
          >
          (oumbra.github.io), tous deux hébergés par GitHub Pages. Chaque image n'est téléchargée
          qu'une fois.
        </li>
      </ul>
      <p>
        GitHub reçoit alors votre adresse IP et, pour les images, la liste de celles demandées,
        comme pour tout site consulté, selon sa propre politique de confidentialité. GitHub, Inc.
        est certifiée dans le cadre du Data Privacy Framework UE-États-Unis.
      </p>

      <h3>2.4 Effacer ses données</h3>
      <p>
        Le bouton « Supprimer les données locales » des options de l'overlay efface tout ce qui est
        décrit au point 2.2 et ferme l'overlay. Vous pouvez aussi supprimer vous-même le programme
        et les dossiers cités.
      </p>

      <h2>3. Le site wakfu-companion.com</h2>
      <p>
        Le site n'a ni compte, ni publicité, ni mesure d'audience, et ne charge aucune ressource
        d'un autre site : ses polices et ses images sont servies par nos serveurs. Il est hébergé
        par Cloudflare, Inc. (États-Unis, certifiée Data Privacy Framework), qui peut journaliser
        des informations techniques standard (adresse IP, user-agent) pour toute requête, selon sa
        propre politique.
      </p>
      <p>
        Le bouton de téléchargement passe par nos serveurs, qui relaient le fichier publié sur
        GitHub : GitHub ne voit pas votre adresse IP. La commande d'installation Linux télécharge en
        revanche le programme directement sur github.com.
      </p>
      <p>
        Le site ne dépose aucun cookie, sauf pendant la récupération de l'historique décrite au
        point 4.
      </p>

      <h2>4. Anciens comptes et récupération de l'historique</h2>
      <h3>4.1 Données conservées</h3>
      <p>
        Les comptes créés sur l'ancienne version du site (connexion par Discord ou Google) sont
        conservés jusqu'à la fin de la période de récupération, en janvier 2027 : adresse e-mail et
        nom affiché transmis par le fournisseur, identifiant de compte chez ce fournisseur, date des
        sessions et navigateur/système utilisé, historique de combats, achats, échanges et
        extractions de pacte, données de configuration synchronisées à l'époque, et un indicateur «
        historique récupéré par l'overlay : oui/non ». Le site n'accepte plus de nouvel historique
        ni de nouveaux réglages : il ne fait que restituer cet historique.
      </p>
      <p>
        Avant la fin de la période, un e-mail prévient les comptes dont l'historique n'a pas encore
        été récupéré (d'où l'indicateur ci-dessus). Les comptes sont ensuite <b>supprimés</b>, avec
        toutes leurs données, et la base qui les contient est arrêtée. D'ici là, un compte sans
        aucune activité pendant 12 mois consécutifs est supprimé automatiquement.
      </p>

      <h3>4.2 Récupérer son historique</h3>
      <p>
        Le bouton « Récupérer mon historique en ligne » de l'onglet « À propos » des options de
        l'overlay ouvre la page d'appairage du site dans votre navigateur. Vous vous connectez avec
        Discord ou Google — nous ne recevons et ne stockons aucun mot de passe —, puis vous
        confirmez le code affiché par l'overlay. L'overlay reçoit alors un jeton de session qui ne
        sert qu'à télécharger votre historique et à le conserver sur votre ordinateur, ainsi que,
        une seule fois, vos anciens réglages (personnages, alertes, mots guettés dans le chat) ; il
        signale ensuite au site que la récupération a réussi, puis la session est supprimée et le
        jeton oublié.
      </p>
      <p>
        Si une version antérieure de l'overlay vous avait laissé connecté, son jeton, conservé dans
        le trousseau du système, sert une dernière fois au lancement suivant : l'overlay termine la
        récupération en arrière-plan, puis supprime la session et efface le jeton. En cas d'échec
        (pas de réseau, par exemple), il réessaie au lancement suivant.
      </p>
      <p>
        Pour vous aider à repérer une demande qui ne viendrait pas de vous, nos serveurs conservent,
        le temps d'une demande d'appairage, le pays déduit par Cloudflare (jamais l'adresse IP) et
        le navigateur/système, tronqué, de l'appareil qui l'a émise : ils sont affichés sur la page
        de confirmation, puis effacés à l'expiration de la demande (5 minutes, au plus tard lors de
        la purge quotidienne). Pour empêcher les tentatives de connexion automatisées, nos serveurs
        comptent aussi les requêtes reçues par adresse IP — seule une empreinte pseudonymisée et non
        réversible de l'adresse est enregistrée — et par compte, le temps d'une fenêtre de 10
        minutes.
      </p>
      <p>
        Trois cookies strictement nécessaires, dispensés de consentement, sont déposés pendant cette
        démarche : <code>__Host-wc_session</code> vous maintient connecté (30 jours glissants, au
        plus tard 180 jours après la connexion) ; <code>__Host-wc_csrf</code> (même durée) empêche
        un autre site d'agir en votre nom ; <code>__Host-wc_oauth_state</code> (10 minutes) lie la
        redirection vers Discord ou Google à votre navigateur.
      </p>

      <h3>4.3 Bases légales, prestataires et transferts</h3>
      <p>
        La conservation et la restitution de votre historique reposent sur l'exécution du contrat
        conclu à la création de votre compte ; les données techniques de connexion et d'appairage,
        sur notre intérêt légitime à assurer la sécurité du service (article 6 du RGPD). Les noms
        des autres joueurs qui figurent dans un historique (participants à un combat, partenaire
        d'un échange) sont traités sur le fondement de notre intérêt légitime à vous restituer un
        historique fidèle : ce sont des pseudonymes de jeu déjà visibles de tous les joueurs
        présents, accessibles au seul titulaire du compte. Tout joueur peut demander le retrait de
        son pseudonyme en nous écrivant (point 6) ; il est alors remplacé dans tous les historiques
        et conservé, seul, dans une liste d'opposition.
      </p>
      <p>
        Les données des comptes sont stockées dans une base PostgreSQL gérée par Databricks, Inc.
        (service Neon), au Royaume-Uni, pays couvert par une décision d'adéquation de la Commission
        européenne (21 décembre 2025, valable jusqu'en 2031) ; Databricks encadre l'accès depuis les
        États-Unis par des clauses contractuelles types. Cloudflare, Inc., Discord, Inc. et Google
        LLC sont certifiées dans le cadre du Data Privacy Framework UE-États-Unis. Si vous vous
        connectez, Discord ou Google traite votre demande selon sa propre politique de
        confidentialité.
      </p>

      <h2>5. Messages envoyés par e-mail</h2>
      <p>
        Si vous nous écrivez (question, exercice de vos droits, rapport de bug), nous recevons votre
        adresse e-mail et le contenu de votre message, pièces jointes comprises. Ils servent
        uniquement à vous répondre et à corriger le problème signalé, sur le fondement de notre
        intérêt légitime à assurer le support du service (article 6.1.f du RGPD), et sont supprimés
        au plus tard 12 mois après la résolution de votre demande.
      </p>

      <h2>6. Vos droits</h2>
      <p>
        Le RGPD vous accorde un droit d'accès, de rectification, d'effacement, de portabilité, de
        limitation et d'opposition sur vos données personnelles. Les données de l'overlay sont sur
        votre seul ordinateur : vous en restez seul maître (point 2.4). Pour les données d'un ancien
        compte, écrivez à
        <a href="mailto:contact@wakfu-companion.com">contact&#64;wakfu-companion.com</a> depuis
        l'adresse du compte : nous vous répondrons dans le délai d'un mois prévu par le RGPD, et
        supprimons le compte sur simple demande. La récupération de l'historique décrite au point
        4.2 vous en remet par ailleurs une copie complète, dans votre overlay.
      </p>

      <h2>7. Questions et réclamations</h2>
      <p>
        Pour toute question relative à cette politique de confidentialité, écrivez à
        <a href="mailto:contact@wakfu-companion.com">contact&#64;wakfu-companion.com</a> ou ouvrez
        une
        <a
          href="https://github.com/Oumbra/wakfu-companion-overlay/issues"
          target="_blank"
          rel="noopener"
          >issue sur GitHub</a
        >. Vous pouvez aussi introduire une réclamation auprès de la Commission nationale de
        l'informatique et des libertés (CNIL), l'autorité de contrôle française, sur
        <a href="https://www.cnil.fr" target="_blank" rel="noopener">cnil.fr</a>. Voir aussi les
        <a routerLink="/terms-of-service">conditions d'utilisation</a>.
      </p>
    </app-legal-layout>
  `,
})
export class PrivacyPolicyComponent {}
