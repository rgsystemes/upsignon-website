import { Metadata } from "next";
import { getDictionary } from "../../../../../translations/translations";
import styles from "../notes.module.css";
import { LinkToAnchor } from "../../../components/linkToAnchor/linkToAnchor";
import Link from "next/link";
import { PlatformWarningIcon } from "../../../features/availabilityIcons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang);
  return {
    title: t.resources.releaseNotes,
    description: t.releaseNotes.metaDescription,
    robots: "noindex, nofollow",
    alternates: {
      canonical: "https://upsignon.eu/fr/resources/release-notes/dashboard",
      languages: {
        fr: "https://upsignon.eu/fr/resources/release-notes/dashboard",
        en: "https://upsignon.eu/en/resources/release-notes/dashboard",
      },
    },
  };
}

export default async function DashboardNotes({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang === "fr") {
    return <FRDashboardNotes />;
  } else {
    return <ENDashboardNotes />;
  }
}

function FRDashboardNotes() {
  return (
    <section className={styles.section}>
      {/* 2.14.0 */}
      <h2>
        <LinkToAnchor id="2.14.0">2.14.0</LinkToAnchor>
      </h2>
      <em>Publiée le 17/12/2026</em>
      <ul>
        <li>Configuration pour l'authentification sans mot de passe (via SSO)</li>
        <li>Possibilité d'archiver des coffres-forts (ce qui libère la licence, contrairement à la désactivation temporaire)</li>
      </ul>
      {/* 2.13.0 */}
      <h2>
        <LinkToAnchor id="2.13.0">2.13.0</LinkToAnchor>
      </h2>
      <em>Publiée le 24/06/2026</em>
      <ul>
        <li>Corrrectifs de sécurité</li>
      </ul>
      {/* 2.12.0 */}
      <h2>
        <LinkToAnchor id="2.12.0">2.12.0</LinkToAnchor>
      </h2>
      <em>Publiée le 03/06/2026</em>
      <ul>
        <li>
          Ajout de la page "Paramètres &gt; Protocole de secours" où les
          administrateurs peuvent configurer les protocoles de récupération de
          secours (Shamir) pour permettre à un nombre prédéfini de personnes de
          confiance de déverrouiller les coffres-forts.
        </li>
      </ul>
      {/* 2.11.0 */}
      <h2>
        <LinkToAnchor id="2.11.0">2.11.0</LinkToAnchor>
      </h2>
      <em>Publiée le 20/04/2026</em>
      <ul>
        <li>Améliorations techniques.</li>
      </ul>
      {/* 2.10.0 */}
      <h2>
        <LinkToAnchor id="2.10.0">2.10.0</LinkToAnchor>
      </h2>
      <em>Publiée le 24/03/2026</em>
      <ul>
        <li>
          Ajout d'un message d'erreur explicite dans le formulaire d'ajout d'une
          banque lorsque le nom de la banque dépasse le nombre de caractères
          autorisés.
        </li>
        <li>
          Ajout de champs de recherche dans les banques et les groupes de
          banques.
        </li>
      </ul>
      {/* 2.9.0 */}
      <h2>
        <LinkToAnchor id="2.9.0">2.9.0</LinkToAnchor>
      </h2>
      <em>Publiée le 08/12/2025</em>
      <ul>
        <li>
          ajout des pages groupe de banque à destination des clients
          multi-banque et MSP (création et gestion des banques, gestion des
          administrateurs)
        </li>
        <li>page licences corrigée et améliorée</li>
        <li>
          ajout d'explications sur la signification des statistiques
          fort/moyen/faible vs vert/orange/rouge
        </li>
        <li>
          correction d'une erreur de validation du formulaire d'ajout d'une
          banque
        </li>
      </ul>
      {/* 2.8.0 */}
      <h2>
        <LinkToAnchor id="2.8.0">2.8.0</LinkToAnchor>
      </h2>
      <em>Publiée le 11/09/2025</em>
      <ul>
        <li>Configuration SSO</li>
        <li>
          Nouvelle interface de la page paramètres par onglets et nouvelles
          options de tri
        </li>
      </ul>
      {/* 2.7.2 */}
      <h2>
        <LinkToAnchor id="2.7.2">2.7.2</LinkToAnchor>
      </h2>
      <em>Publiée le 28/06/2025</em>
      <ul>
        <li>
          Améliore la documentation de la configuration Microsoft Entra et
          corrige un bug.
        </li>
      </ul>
      {/* 2.7.1 */}
      <h2>
        <LinkToAnchor id="2.7.1">2.7.1</LinkToAnchor>
      </h2>
      <em>Publiée le 19/06/2025</em>
      <ul>
        <li>
          Le mode simple est désormais le mode par défaut pour les autorisations
          de navigateur. Les administrateurs peuvent choisir de forcer le mode
          sécurisé.
        </li>
      </ul>
      {/* 2.7.0 */}
      <h2>
        <LinkToAnchor id="2.7.0">2.7.0</LinkToAnchor>
      </h2>
      <em>Publiée le 13/06/2025</em>
      <ul>
        <li>(Superadmin) Amélioration du formulaire de création de banque</li>
        <li>Autres correctifs</li>
      </ul>
      {/* 2.6.0 */}
      <h2>
        <LinkToAnchor id="2.6.0">2.6.0</LinkToAnchor>
      </h2>
      <em>Publiée le 03/06/2025</em>
      <ul>
        <li>
          Ajout d'un paramètre pour autoriser le mode simple pour l'autorisation
          des extensions de navigateur. (Voir les notes de versions de la{" "}
          <Link href="/fr/resources/release-notes/app#7.12.1">
            version 7.12.1 de l'application
          </Link>
          .)
        </li>
      </ul>
      {/* 2.5.0 */}
      <h2>
        <LinkToAnchor id="2.5.0">2.5.0</LinkToAnchor>
      </h2>
      <em>Publiée le 18/02/2025</em>
      <ul>
        <li>
          Ajout de paramètres pour contrôler les durées de verrouillage
          automatique maximale et par défaut.
        </li>
        <li>
          Ajout de 2 niveaux d'accès supplémentaires aux coffres-forts partagés
          - éditeur et aveugle. Voir les notes de version de la{" "}
          <Link href="/fr/resources/release-notes/app#7.11.0">
            version 7.11.0 de l'application
          </Link>
          .
        </li>
        <li>
          Amélioration de la documentation et les tests de la configuration de
          Microsoft Entra.
        </li>
      </ul>
      {/* 2.4.0 */}
      <h2>
        <LinkToAnchor id="2.4.0">2.4.0</LinkToAnchor>
      </h2>
      <em>Publiée le 17/12/2024</em>
      <ul>
        <li>
          L'envoi d'un email d'invitation aux nouveaux administrateurs n'est
          plus automatique.
        </li>
        <li>
          Les administrateurs autorisés peuvent regénérer leur lien d'invitation
          de façon autonome depuis la page de login.
        </li>
      </ul>
      {/* 2.3.2 */}
      <h2>
        <LinkToAnchor id="2.3.2">2.3.2</LinkToAnchor>
      </h2>
      <em>Publiée le 25/10/2024</em>
      <ul>
        <li>correction d'un problème sur la page licences</li>
      </ul>
      {/* 2.3.1 */}
      <h2>
        <LinkToAnchor id="2.3.1">2.3.1</LinkToAnchor>
      </h2>
      <em>Publiée le 09/10/2024</em>
      <ul>
        <li>
          correction d'un crash sur la fonction d'export de la base de données
        </li>
      </ul>
      {/* 2.3.0 */}
      <h2>
        <LinkToAnchor id="2.3.0">2.3.0</LinkToAnchor>
      </h2>
      <em>Publiée le 03/10/2024</em>
      <ul>
        <li>
          ajout d'un paramètre pour empêcher l'affichage de la popup de
          mise-à-jour dans l'application (à partir de la version 7.9.0 de
          l'application)
        </li>
        <li>
          correction d'affichage (notamment sur le test de configuration
          Microsoft Entra)
        </li>
      </ul>
      {/* 2.2.0 */}
      <h2>
        <LinkToAnchor id="2.2.0">2.2.0</LinkToAnchor>
      </h2>
      <em>Publiée le 19/07/2024</em>
      <ul>
        <li>
          ajout d’un onglet “Licences“ affichant les licences passées et actives
          dont vous êtes titulaire
        </li>
        <li>
          les banques de test sans date d’expiration sont désormais considérées
          comme expirées
        </li>
        <li>
          correction d’un bug empêchant l’ajout d’un administrateur existant à
          une nouvelle banque
        </li>
        <li>
          (superadmin) suppression du statut de chaîne de certification qui ne
          fonctionnait pas correctement
        </li>
        <li>améliorations d’affichage</li>
        <li>
          suppression des derniers reliquats d’interface des coffres-forts
          non-migrés
        </li>
      </ul>
      {/* 2.1.0 */}
      <h2>
        <LinkToAnchor id="2.1.0">2.1.0</LinkToAnchor>
      </h2>
      <em>Publiée le 27/06/2024</em>
      <ul>
        <li>
          mise-à-jour des liens vers les pages de téléchargement et de notes de
          version
        </li>
        <li>
          la liste des éléments d’un dossier partagé est désormais repliable
        </li>
        <li>compatibilité avec le serveur UpSignOn PRO 2.1.0</li>
      </ul>
      {/* 2.0.2 */}
      <h2>
        <LinkToAnchor id="2.0.2">2.0.2</LinkToAnchor>
      </h2>
      <em>Publiée le 30/05/2024</em>
      <ul>
        <li>correctifs d’affichage mineurs d’affichage</li>
        <li>correction de la recherche dans les coffres-forts partagés</li>
      </ul>

      {/* 2.0.1 */}
      <h2>
        <LinkToAnchor id="2.0.1">2.0.1</LinkToAnchor>
      </h2>
      <em>Publiée le 21/05/2024</em>
      <ul>
        <li>
          correctif : pour empêcher sa désactivation automatique, il n’est plus
          possible de modifier l’adresse email d’un coffre-fort vers une adresse
          email non autorisée
        </li>
      </ul>

      {/* 2.0.0 */}
      <h2>
        <LinkToAnchor id="2.0.0">2.0.0</LinkToAnchor>
      </h2>
      <em>Publiée le 17/05/2024</em>
      <p>
        <strong>
          <PlatformWarningIcon /> Cette version nécessite NodeJS 20 ou
          ultérieur.
        </strong>
      </p>
      <ul>
        <li>mise-à-jour des dépendances (node 20 ou ultérieur requis)</li>
        <li>interface de configuration de Microsoft Entra</li>
        <ul>
          <li>
            affichage des utilisateurs désactivés car supprimés de Microsoft
            Entra
          </li>
        </ul>
        <li>
          les coffres-forts non migrés (c’est-à-dire n’utilisant pas
          l’application version 7) sont triés en premier et mis en exergue
        </li>
      </ul>

      {/* 1.15.0 */}
      <h2>
        <LinkToAnchor id="1.15.0">1.15.0</LinkToAnchor>
      </h2>
      <em>Publiée le 30/04/2024</em>
      <ul>
        <li>
          ajoute un mécanisme pour simplifier le changement d’URL du serveur
        </li>
        <li>
          correctif: lors de l’envoi d’email aux utilisateurs via la console, si
          la liste d’emails contient des emails récupérés par le filtre “non
          migré v7” ou “utilisateurs msi”, ces emails sont utilisées comme
          destinataires
        </li>
      </ul>

      {/* 1.14.0 */}
      <h2>
        <LinkToAnchor id="1.14.0">1.14.0</LinkToAnchor>
      </h2>
      <em>Publiée le 09/04/2024</em>
      <ul>
        <li>
          les heures d’expiration des codes à usage unique envoyés par le
          serveur dans les emails de mots de passe oubliés ou d’invitation
          administrateur sont désormais affichés à l’heure locale du serveur et
          non à l’heure UTC.
        </li>
        <li>
          ajout des liens d’inscription à nos newsletters techniques et admin
        </li>
      </ul>

      {/* 1.13.1 */}
      <h2>
        <LinkToAnchor id="1.13.1">1.13.1</LinkToAnchor>
      </h2>
      <em>Publiée le 04/04/2024</em>
      <ul>
        <li>
          affichage de l’email de l’admin qui autorise la réinitialisation de
          mot de passe d’un utilisateur
        </li>
      </ul>

      {/* 1.13.0 */}
      <h2>
        <LinkToAnchor id="1.13.0">1.13.0</LinkToAnchor>
      </h2>
      <em>Publiée le 03/04/2024</em>
      <ul>
        <li>
          ajoute une fonction pour récupérer les utilisateurs ayant une version
          msi de l’application sur Windows
        </li>
        <li>
          ajoute une fonction pour récupérer les utilisateurs n’ayant pas encore
          fait la mise-à-jour de leurs données vers la version 7
        </li>
        <li>
          ajoute une interface pour configurer les plateformes autorisées, par
          banque et par utilisateur.
        </li>
        <li>
          ajoute une option pour exiger la validation manuelle d’un
          administrateur pour l’ajout d’un deuxième appareil (désactivé par
          défaut).
        </li>
        <li>
          améliore l’affichage des types d’appareils et l’affichage des options
          de banque et d’utilisateur
        </li>
        <li>
          superadmin / paramètres : ajoute un indicateur de validité de la
          chaîne de certification du serveur UpSignOn PRO
        </li>
        <li>mise-à-jour des dépendances et correctifs de sécurité</li>
      </ul>

      {/* 1.12.0 */}
      <h2>
        <LinkToAnchor id="1.12.0">1.12.0</LinkToAnchor>
      </h2>
      <em>Publiée le 20/12/2023</em>
      <ul>
        <li>
          suppression de la page dépréciée “Comptes partagés” du menu et ajout
          d’un lien vers cette page depuis la page “Coffres-forts partagés”
          (avant suppression définitive d’ici quelques mois)
        </li>
        <li>déplacement des liens utiles vers la page “Vue d’ensemble”</li>
        <li>ajout des liens vers</li>
        <ul>
          <li>les tutoriels</li>
          <li>les notes de version</li>
          <li>la page de téléchargements</li>
        </ul>
      </ul>

      {/* 1.11.0 */}
      <h2>
        <LinkToAnchor id="1.11.0">1.11.0</LinkToAnchor>
      </h2>
      <em>Publiée le 13/12/2023</em>
      <ul>
        <li>ajout de la page notes de version</li>
        <li>page “Extracts et communications” renommée en “Autres”</li>
        <li>
          mise à jour de l’affichage du paramètre “export CSV” : il est vert si
          l’export CSV est désactivé, ce qui est le paramètre le plus sécurisé,
          et orange sinon, pour alerter sur un choix moins fort
        </li>
        <li>correction de l’affichage des dates de dernière session</li>
        <li>
          ajout du token de réinitialisation de mot de passe après son
          approbation pour éviter les blocages en cas de problème sur l’envoi
          des emails
        </li>
        <li>
          correctif sur la saisie des adresses email autorisées sur une banque :
          les espaces ne sont plus pris en compte pour éviter les erreurs de
          saisie
        </li>
        <li>suppression des paramètres openID obsolètes et non utilisés</li>
      </ul>
    </section>
  );
}
function ENDashboardNotes() {
  return (
    <section className={styles.section}>
      {/* 2.14.0 */}
      <h2>
        <LinkToAnchor id="2.14.0">2.14.0</LinkToAnchor>
      </h2>
      <em>Published on 17/12/2026</em>
      <ul>
        <li>Configuration for passwordless authentication (via SSO)</li>
        <li>
          Ability to archive vaults (which frees up the license, unlike
          temporary deactivation)
        </li>
      </ul>
      {/* 2.13.0 */}
      <h2>
        <LinkToAnchor id="2.13.0">2.13.0</LinkToAnchor>
      </h2>
      <em>Published on 24/06/2026</em>
      <ul>
        <li>Security fixes</li>
      </ul>
      {/* 2.12.0 */}
      <h2>
        <LinkToAnchor id="2.12.0">2.12.0</LinkToAnchor>
      </h2>
      <em>Published on 03/06/2026</em>
      <ul>
        <li>
          Adds the page "Settings &gt; Recovery Protocol" where administrators
          can configure the recovery protocols (Shamir) to allow a predefined
          number of trusted individuals to unlock the vaults.
        </li>
      </ul>
      {/* 2.11.0 */}
      <h2>
        <LinkToAnchor id="2.11.0">2.11.0</LinkToAnchor>
      </h2>
      <em>Published on 20/04/2026</em>
      <ul>
        <li>Technical improvements.</li>
      </ul>
      {/* 2.10.0 */}
      <h2>
        <LinkToAnchor id="2.10.0">2.10.0</LinkToAnchor>
      </h2>
      <em>Published on 24/03/2026</em>
      <ul>
        <li>
          Adds an explicit error message on the bank creation form when the bank
          name overflows the maximum number of characters.
        </li>
        <li>Add search fields on banks and groups of banks.</li>
      </ul>
      {/* 2.9.0 */}
      <h2>
        <LinkToAnchor id="2.9.0">2.9.0</LinkToAnchor>
      </h2>
      <em>Published on 08/12/2025</em>
      <ul>
        <li>
          Addition of bank group pages for multi-bank customers and MSPs
          (creation and management of banks, management of administrators)
        </li>
        <li>Licence page corrected and improved</li>
        <li>
          Added explanations of the meaning of strong/medium/weak vs
          green/orange/red statistics
        </li>
        <li>
          Corrected an error in the validation of the form for adding a bank
        </li>
      </ul>
      {/* 2.8.0 */}
      <h2>
        <LinkToAnchor id="2.8.0">2.8.0</LinkToAnchor>
      </h2>
      <em>Published on 11/09/2025</em>
      <ul>
        <li>SSO Configuration</li>
        <li>New tab interface for settings page and new sorting options</li>
      </ul>
      {/* 2.7.2 */}
      <h2>
        <LinkToAnchor id="2.7.2">2.7.2</LinkToAnchor>
      </h2>
      <em>Published on 28/06/2025</em>
      <ul>
        <li>Improves Microsoft Entra configuration doc and fixes a bug.</li>
      </ul>
      {/* 2.7.1 */}
      <h2>
        <LinkToAnchor id="2.7.1">2.7.1</LinkToAnchor>
      </h2>
      <em>Published on 19/06/2025</em>
      <ul>
        <li>
          The easy mode is now the default for browser authorizations.
          Administrators can choose to force the secure mode.
        </li>
      </ul>
      {/* 2.7.0 */}
      <h2>
        <LinkToAnchor id="2.7.0">2.7.0</LinkToAnchor>
      </h2>
      <em>Published on 13/06/2025</em>
      <ul>
        <li>(Superadmin) Improves the bank creation form</li>
        <li>Other fixes</li>
      </ul>
      {/* 2.6.0 */}
      <h2>
        <LinkToAnchor id="2.6.0">2.6.0</LinkToAnchor>
      </h2>
      <em>Published on 03/06/2025</em>
      <ul>
        <li>
          Adds a setting to allow the simple mode for authorizing the browser
          extensions. (See release notes for{" "}
          <Link href="/en/resources/release-notes/app#7.12.1">
            version 7.12.1 of the application
          </Link>
          .)
        </li>
      </ul>
      {/* 2.5.0 */}
      <h2>
        <LinkToAnchor id="2.5.0">2.5.0</LinkToAnchor>
      </h2>
      <em>Published on 17/02/2025</em>
      <ul>
        <li>
          Adds parameters to control the maximum and default autolock durations.
        </li>
        <li>
          Adds 2 levels of access to shared vaults - editor and blind. See
          release notes for{" "}
          <Link href="/en/resources/release-notes/app#7.11.0">
            version 7.11.0 of the application
          </Link>
          .
        </li>
        <li>
          Improves the documentation and tests for the configuration of
          Microsoft Entra.
        </li>
      </ul>
      {/* 2.4.0 */}
      <h2>
        <LinkToAnchor id="2.4.0">2.4.0</LinkToAnchor>
      </h2>
      <em>Published on 17/12/2024</em>
      <ul>
        <li>
          Sending an invitation email to new administrators is no longer
          automatic.
        </li>
        <li>
          Authorised administrators can regenerate their invitation link
          autonomously from the login page.
        </li>
      </ul>
      {/* 2.3.2 */}
      <h2>
        <LinkToAnchor id="2.3.2">2.3.2</LinkToAnchor>
      </h2>
      <em>Published on 25/10/2024</em>
      <ul>
        <li>fixes an issue on the licences page</li>
      </ul>
      {/* 2.3.1 */}
      <h2>
        <LinkToAnchor id="2.3.1">2.3.1</LinkToAnchor>
      </h2>
      <em>Published on 09/10/2024</em>
      <ul>
        <li>fixes a crash on the extract database function</li>
      </ul>
      {/* 2.3.0 */}
      <h2>
        <LinkToAnchor id="2.3.0">2.3.0</LinkToAnchor>
      </h2>
      <em>Published on 03/10/2024</em>
      <ul>
        <li>
          adds a parameter to prevent the display of the app update popup in the
          app (since version 7.9.0 of the application)
        </li>
        <li>
          fixes wording and displays (in particular on the Microsoft Entra
          configuration test)
        </li>
      </ul>
      {/* 2.2.0 */}
      <h2>
        <LinkToAnchor id="2.2.0">2.2.0</LinkToAnchor>
      </h2>
      <em>Published on 19/07/2024</em>
      <ul>
        <li>
          adds a “Licences“ tab displaying all passed and active licences that
          you hold
        </li>
        <li>test banks without an expiry date are now considered expired</li>
        <li>
          fixed a bug preventing an existing administrator from being added to a
          new bank
        </li>
        <li>
          (superadmin) removal of certification chain status that was not
          working correctly
        </li>
        <li>interface improvements</li>
        <li>deletion of the last interface remains of non-migrated vaults</li>
      </ul>
      {/* 2.1.0 */}
      <h2>
        <LinkToAnchor id="2.1.0">2.1.0</LinkToAnchor>
      </h2>
      <em>Published on 27/06/2024</em>
      <ul>
        <li>updated links to download and release notes pages</li>
        <li>the list of items in a shared folder is now collapsible</li>
        <li>compatibility with UpSignOn PRO 2.1.0 server</li>
      </ul>
      {/* 2.0.2 */}
      <h2>
        <LinkToAnchor id="2.0.2">2.0.2</LinkToAnchor>
      </h2>
      <em>Published on 30/05/2024</em>
      <ul>
        <li>minor display fixes</li>
        <li>fixes search in shared vaults</li>
      </ul>
      {/* 2.0.1 */}
      <h2>
        <LinkToAnchor id="2.0.1">2.0.1</LinkToAnchor>
      </h2>
      <em>Published on 21/05/2024</em>
      <ul>
        <li>
          fix: to prevent its automatic deactivation, it is no longer possible
          to modify a vault’s email address to an unauthorized email address
        </li>
      </ul>
      {/* 2.0.0 */}
      <h2>
        <LinkToAnchor id="2.0.0">2.0.0</LinkToAnchor>
      </h2>
      <em>Published on 17/05/2024</em>
      <p>
        <strong>
          <PlatformWarningIcon /> This version requires NodeJS 20 or later.
        </strong>
      </p>
      <ul>
        <li>dependency update (node 20 or later required)</li>
        <li>Microsoft Entra configuration interface</li>
        <ul>
          <li>
            display of disabled users because they were deleted from Microsoft
            Entra
          </li>
        </ul>
        <li>
          non-migrated vaults (i.e. not using the version 7 application) are
          sorted first and highlighted
        </li>
      </ul>
      {/* 1.15.0 */}
      <h2>
        <LinkToAnchor id="1.15.0">1.15.0</LinkToAnchor>
      </h2>
      <em>Published on 30/04/2024</em>
      <ul>
        <li>adds a mechanism to simplify changing server URL</li>
        <li>
          fix: when sending email to users via console, if the email list
          contains emails recovered by the “non-migrated v7” or “msi users”
          filter, these emails are used as recipients
        </li>
      </ul>
      {/* 1.14.0 */}
      <h2>
        <LinkToAnchor id="1.14.0">1.14.0</LinkToAnchor>
      </h2>
      <em>Published on 09/04/2024</em>
      <ul>
        <li>
          expiration times for one-time codes sent by the server in password
          emails forgotten or admin invitations are now displayed at the
          server’s local time and not at the local time UTC.
        </li>
        <li>
          adds of subscription links to our technical and admin newsletters
        </li>
      </ul>
      {/* 1.13.1 */}
      <h2>
        <LinkToAnchor id="1.13.1">1.13.1</LinkToAnchor>
      </h2>
      <em>Published on 04/04/2024</em>
      <ul>
        <li>
          display of the admin email which authorizes the reset of a user’s
          password
        </li>
      </ul>
      {/* 1.13.0 */}
      <h2>
        <LinkToAnchor id="1.13.0">1.13.0</LinkToAnchor>
      </h2>
      <em>Published on 03/04/2024</em>
      <ul>
        <li>
          adds a function to retrieve users with an msi version of the
          application on Windows
        </li>
        <li>
          adds a function to retrieve users who have not yet updated their data
          to version 7
        </li>
        <li>
          adds an interface to configure authorized platforms, by bank and by
          user
        </li>
        <li>
          adds an option to require manual validation from an administrator for
          adding a second device (disabled by default)
        </li>
        <li>
          improves the display of device types and the display of bank and user
          options
        </li>
        <li>
          superadmin / settings: adds a validity indicator for the UpSignOn PRO
          server certification chain
        </li>
        <li>dependency updates and security fixes</li>
      </ul>
      {/* 1.12.0 */}
      <h2>
        <LinkToAnchor id="1.12.0">1.12.0</LinkToAnchor>
      </h2>
      <em>Published on 20/12/2023</em>
      <ul>
        <li>
          removes the deprecated “Shared Accounts” page from the menu and adds a
          link to this page from the “Shared vaults” page (before permanent
          deletion within a few months)
        </li>
        <li>moves useful links to the “Overview” page</li>
        <li>adds links to</li>
        <ul>
          <li>tutorials</li>
          <li>release notes</li>
          <li>the downloads page</li>
        </ul>
      </ul>
      {/* 1.11.0 */}
      <h2>
        <LinkToAnchor id="1.11.0">1.11.0</LinkToAnchor>
      </h2>
      <em>Published on 12/13/2023</em>
      <ul>
        <li>adds a release notes page</li>
        <li>“Extracts and communications” page renamed to “Others”</li>
        <li>
          updates the display of the “CSV export” parameter: it is green if CSV
          export is disabled, which is the most secure setting, and orange
          otherwise, to alert you to a less strong choice
        </li>
        <li>fixes the display of last session dates</li>
        <li>
          adds the password reset token after its approval to avoid blockages in
          the event of problem sending emails
        </li>
        <li>
          fixes the entry of email addresses authorized on a bank: spaces are no
          longer taken into account to avoid entry errors
        </li>
        <li>removing obsolete and unused openID parameters</li>
      </ul>
    </section>
  );
}
