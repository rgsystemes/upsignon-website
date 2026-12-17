import { Metadata } from "next";
import styles from "../notes.module.css";
import { getDictionary } from "../../../../../translations/translations";
import { LinkToAnchor } from "../../../components/linkToAnchor/linkToAnchor";
import Link from "next/link";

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
      canonical: "https://upsignon.eu/fr/resources/release-notes/app",
      languages: {
        fr: "https://upsignon.eu/fr/resources/release-notes/app",
        en: "https://upsignon.eu/en/resources/release-notes/app",
      },
    },
  };
}

export default async function AppNotes({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang === "fr") {
    return <FRAppNotes />;
  } else {
    return <ENAppNotes />;
  }
}

function FRAppNotes() {
  return (
    <section className={styles.section}>
      {/* 7.21.0 */}
      <h2>
        <LinkToAnchor id="7.21.0">7.21.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publié le 17/12/2026</em>
      </p>
      <ul>
        <li>Déverrouillage sans mot de passe avec SSO (coffres-forts PRO)</li>
        <li>Conservation temporaire de l'historique des mots de passe générés</li>
        <li>Possibilité d'activer la procédure de mot de passe oublié par email même lorsque le SSO est activé</li>
        <li>Message d'erreur explicite pour les coffres-forts désactivés et archivés</li>
        <li>Refonte de l'installateur msi et correctif sur les raccourcis cassés à chaque mise-à-jour</li>
      </ul>
      {/* 7.20.2 */}
      <h2>
        <LinkToAnchor id="7.20.2">7.20.2</LinkToAnchor>
      </h2>
      <p>
        <em>Publié le 26/10/2026 (windows uniquement)</em>
      </p>
      <ul>
        <li>Corrige un bug conduisant à la suppression du secret biométrique.</li>
      </ul>
      {/* 7.20.1 */}
      <h2>
        <LinkToAnchor id="7.20.1">7.20.1</LinkToAnchor>
      </h2>
      <p>
        <em>Publié le 21/10/2026 (windows msi uniquement)</em>
      </p>
      <ul>
        <li>Corrige un problème d'installation sur Windows via le MSI 7.20.0</li>
      </ul>
      {/* 7.20.0 */}
      <h2>
        <LinkToAnchor id="7.20.0">7.20.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publié le 14/10/2026</em>
      </p>
      <ul>
        <li>Ajout d'un système de corbeille</li>
        <li>Correctifs divers</li>
      </ul>
      {/* 7.19.1 */}
      <h2>
        <LinkToAnchor id="7.19.1">7.19.1</LinkToAnchor>
      </h2>
      <p>
        <em>Publié le 14/09/2026</em>
      </p>
      <ul>
        <li>Correctifs de bugs mineurs.</li>
      </ul>
      {/* 7.19.0 */}
      <h2>
        <LinkToAnchor id="7.19.0">7.19.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publié le 05/08/2026</em>
      </p>
      <ul>
        <li>Correctifs de sécurité.</li>
        <li>Les coffres-forts partagés se synchronisent désormais immédiatement chez leurs nouveaux destinataires.</li>
        <li>Correction d'un crash (écran noir) de l'application après son verrouillage automatique.</li>
        <li>Création de nouveaux éléments directement dans un dossier via de nouvelles options dans le menu des dossiers.</li>
        <li>Amélioration et correctifs dans le remplissage automatique sur Android.</li>
        <li>Arrêt des livraisons de l'application au format AppImage pour Linux.</li>
      </ul>
      {/* 7.18.0 */}
      <h2>
        <LinkToAnchor id="7.18.0">7.18.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publié le 23/06/2026</em>
      </p>
      <ul>
        <li>Nouveau filtre TOTP.</li>
        <li>Nouvelle option pour enregistrer le filtre.</li>
        <li>Amélioration du système de redirection après la migration d'une banque (PRO).</li>
        <li>Correction d'un bug produisant une alerte de sécurité pour certains utilisateurs.</li>
        <li>Améliorations techniques diverses.</li>
      </ul>
      {/* 7.17.0 */}
      <h2>
        <LinkToAnchor id="7.17.0">7.17.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 03/06/2026</em>
      </p>
      <ul>
        <li>
          Ajout d'un nouveau système de récupération de compte de secours basé
          sur le protocole Shamir. Détails{" "}
          <Link href="https://upsignon.notion.site/Mot-de-passe-oubli-proc-dure-de-secours-PRO-3198e9b7eb9280ab8636e6dc7b5526e7?pvs=25">
            ici
          </Link>
          . Attention, ce système nécessite une configuration administrateur
          pour être opérationnel.
        </li>
      </ul>
      {/* 7.16.1 */}
      <h2>
        <LinkToAnchor id="7.16.1">7.16.1</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 11/05/2026</em>
      </p>
      <ul>
        <li>
          Correction d'un bug empêchant l'affichage des données chez certains
          utilisateurs dans des cas particuliers.
        </li>
      </ul>
      {/* 7.16.0 */}
      <h2>
        <LinkToAnchor id="7.16.0">7.16.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 06/05/2026</em>
      </p>
      <strong>Améliorations</strong>
      <ul>
        <li>
          Export : le message de fin d’export indique désormais le nombre
          d’éléments réellement importés.
        </li>
        <li>
          Amélioration de la migration SaaS : prise en compte des redirections
          DNS pour permettre l’arrêt plus rapide des serveurs on‑premise après
          la bascule.
        </li>
      </ul>
      <strong>Correctifs</strong>
      <ul>
        <li>
          Correction d’un dysfonctionnement : coller vers UpSignOn depuis
          l’historique du presse-papier ne fonctionnait pas.
        </li>
        <li>
          Correction d’un crash lors de l’export en cas de références
          circulaires.
        </li>
        <li>
          Correction d’un problème d’accès à la page « Gérer les accès » lorsque
          l'adresse email du coffre-fort contenait des majuscules.
        </li>
        <li>
          Correction d’un comportement gênant : la recherche
          s’auto‑sélectionnait.
        </li>
        <li>
          Le message d’avertissement « Mode hors‑ligne » disparaît correctement
          quand la connexion est rétablie.
        </li>
        <li>
          Correction d’une erreur de synchronisation lorsque l’accès à un
          coffre-fort partagé a été retiré.
        </li>
      </ul>
      {/* 7.15.7 */}
      <h2>
        <LinkToAnchor id="7.15.7">7.15.7</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 04/03/2026</em>
      </p>
      <ul>
        <li>
          Gestion des doublons : sont désormais considérés comme doublons
          uniquement les comptes strictement identiques. La création automatique
          ou l'import ne créent toujours pas de doublons mais la création
          manuelle permet maintenant d'en créer.
        </li>
        <li>
          Correction d'un bug lié à la résolution DNS de localhost sur certaines
          configurations windows.
        </li>
        <li>
          Correction d'un problème d'affichage des polices sur windows server
          2016.
        </li>
      </ul>
      {/* 7.15.3 */}
      <h2>
        <LinkToAnchor id="7.15.3">7.15.3</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 16/02/2026</em>
      </p>
      <ul>
        <li>
          Rend transparent le changement de port de la websocket de l'extension
          de navigateur au redémarrage de l'application.
        </li>
        <li>
          Corrige un bug déconnectant l'extension de navigateur en mode sécurisé
          suite à la synchronisation d'un coffre-fort.
        </li>
      </ul>
      {/* 7.15.1 */}
      <h2>
        <LinkToAnchor id="7.15.1">7.15.1 (7.15.2 sur Windows)</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 02/02/2026</em>
      </p>
      <ul>
        <li>Corrige plusieurs problèmes relatifs aux statuts des extensions</li>
      </ul>
      {/* 7.15.0 */}
      <h2>
        <LinkToAnchor id="7.15.0">7.15.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publié le 21/01/2026</em>
      </p>
      <p>
        <strong>Améliorations et correctifs</strong>
      </p>
      <ul>
        <li>Support des VPN sur macOS</li>
        <li>
          Amélioration et correction du statut des extensions de navigateur
        </li>
        <li>Nouveau formulaire pour contacter le support</li>
        <li>
          Nouvelles durées d'autorisation du partage d'écran de l'application
          (Windows, iOS, Android)
        </li>
        <li>Possibilité d'arrêter de partager un dossier</li>
        <li>
          Corrections de bugs mineurs (crash après une copie dans certains cas,
          scan de QR code sur macOS, import des TOTP pour certains formats
          d'export)
        </li>
      </ul>
      {/* 7.14.0 */}
      <h2>
        <LinkToAnchor id="7.14.0">7.14.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 18/11/2025</em>
      </p>
      <p>
        <strong>Nouveauté</strong>
      </p>
      <ul>
        <li>Nouveau design et nouveau logo !</li>
      </ul>
      <p>
        <strong>Correctifs</strong>
      </p>
      <ul>
        <li>
          corrige un problème empêchant le scroll sur la modale de choix de la
          biométrie.
        </li>
        <li>
          corrige un problème empêchant la mise à jour de l'application lors du
          clic sur mettre à jour dans l'application sur les applications windows
          store.
        </li>
      </ul>
      <p>Améliorations techniques</p>
      <p>ATTENTION ! iOS 12 et macOS 10.14 ne sont plus supportés.</p>
      {/* 7.13.1 */}
      <h2>
        <LinkToAnchor id="7.13.1">7.13.1</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 03/11/2025</em>
      </p>
      <p>
        <strong>Correctifs</strong>
      </p>
      <ul>
        <li>
          correction d'un problème conduisant à des écrans noirs ou blancs dans
          différents cas
        </li>
        <li>
          correction d'un problème empêchant l'accès à la console de supervision
          si le compte associé est partagé dans le coffre-fort
        </li>
        <li>
          correction d'un problème empêchant d'ajouter un coffre-fort PRO sur
          Linux
        </li>
        <li>affichage des dates en heure locale (au lieu de l'heure UTC)</li>
        <li>
          non création de doublons lors de l'ajout manuel d'un compte ou lors de
          l'import CSV
        </li>
        <li>
          possibilité d'importer plusieurs accès à la console de supervision
          dans le même coffre-fort
        </li>
      </ul>
      <p>
        <strong>Nouveautés</strong>
      </p>
      <ul>
        <li>annonce d'un prochain changement de design</li>
      </ul>
      {/* 7.13.0 */}
      <h2>
        <LinkToAnchor id="7.13.0">7.13.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 11/09/2025</em>
      </p>
      <ul>
        <li>PRO: Enrôlement d'appareil par SSO</li>
        <li>PRO: Mot de passe oublié autonome par SSO</li>
        <li>
          WINDOWS: corrige un problème empêchant la fermeture de l'application
          lors de sa mise-à-jour
        </li>
        <li>
          corrige le champ note qui n'était plus multiligne sur la page de
          création des codes et des comptes
        </li>
        <li>
          corrige le champ d'édition du mot de passe maître qui ne fonctionnait
          plus dans certains cas
        </li>
        <li>corrige l’avertissement sur les appareils jailbreakés/rootés</li>
      </ul>
      {/* 7.12.4 */}
      <h2>
        <LinkToAnchor id="7.12.4">7.12.4</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 30/06/2025</em>
      </p>
      <ul>
        <li>
          importe les graines TOTP lorsqu'elle sont exportées en tant qu'URL
          dans les fichiers XML
        </li>
        <li>corrige un problème avec le format de certains fichiers CSV </li>
        <li>
          corrige un problème conduisant à la désactivation de la biométrie à
          chaque redémarrage
        </li>
      </ul>
      {/* 7.12.3 */}
      <h2>
        <LinkToAnchor id="7.12.3">7.12.3</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 25/06/2025</em>
      </p>
      <ul>
        <li>
          Adapte l'application pour utiliser par défaut le mode simple pour
          l'autorisation des extensions de navigateur. L'utilisateur peut
          choisir d'activer manuellement le mode de sécurité renforcée.
        </li>
        <li>
          Améliore la détection des navigateurs sur Windows et ajoute un bouton
          pour autoriser un navigateur qui n'apparait pas dans la liste.
        </li>
        <li>Améliore certaines formulations.</li>
        <li>
          Corrige le cas de déclenchement de la recherche de mise-à-jour pour
          les applications Windows msi.
        </li>
      </ul>
      {/* 7.12.2 */}
      <h2>
        <LinkToAnchor id="7.12.2">7.12.1 et 7.12.2</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 13/06/2025</em>
      </p>
      <ul>
        <li>Import/export des graines TOTP.</li>
        <li>
          Nouveau logo dans l'application pour annoncer le rachat par SEPTEO IT
          SOLUTIONS (anciennement RG System).
        </li>
        <li>
          Nouveau système d'autorisation de l'extension de navigateur apportant
          des améliorations de sécurité et d'UX.
        </li>
        <li>
          Possibilité d'activer une version simplifiée mais moins sécurisée du
          nouveau protocole d'autorisation des extensions de navigateur.
        </li>
      </ul>
      {/* 7.11.0 */}
      <h2>
        <LinkToAnchor id="7.11.0">7.11.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 18/02/2025</em>
      </p>
      <ul>
        <li>
          PRO - Utilise un nouveau modèle de niveaux d'accès aux coffres-forts
          partagés en ajoutant les niveaux "éditeur" et "aveugle" en plus des
          niveaux "propriétaire" et "lecteur" précédents.
        </li>
        <li>
          PRO - Applique les valeurs maximum et par défaut du délai de
          verrouillage automatique définis par les administrateurs depuis la
          console.
        </li>
        <li>
          ajoute un champ de recherche dans la popup de sélection d'un dossier
          cible lors du placement ou du déplacement d'un élément.
        </li>
        <li>
          ajoute une explication sur les raisons de la note de force d'un mot de
          passe.
        </li>
        <li>corrige des bugs d'affichage et de navigation.</li>
        <li>
          Windows MSI - les packages msi proposent désormais une interface de
          mise-à-jour intégrée, sans ouverture du site web.
        </li>
        <li>
          Linux - publication via snapcraft uniquement au lieu de AppImage.
        </li>
      </ul>
      {/* 7.10.6 */}
      <h2>
        <LinkToAnchor id="7.10.6">7.10.6</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 20/01/2025</em>
      </p>
      <ul>
        <li>
          Correctif sur le package MSI pour Windows : l'ouverture de plusieurs
          fenêtres de l'application n'est plus possible.
        </li>
      </ul>
      {/* 7.10.5 */}
      <h2>
        <LinkToAnchor id="7.10.5">7.10.5</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 11/12/2024</em>
      </p>
      <ul>
        <li>
          Extension Safari 1.2.1 (cf les{" "}
          <Link href="https://upsignon.eu/fr/resources/release-notes/extension#1.2.1">
            notes de version dédiées
          </Link>
          )
        </li>
        <li>
          corrige un blocage de l'application après l'affichage de la popup de
          mise-à-jour.
        </li>
        <li>
          corrige la gestion de la réauthentification automatique des
          coffres-forts PRO en cours de session.
        </li>
        <li>corrige d'autres problèmes mineurs</li>
      </ul>
      {/* 7.10.3 */}
      <h2>
        <LinkToAnchor id="7.10.3">7.10.3</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 05/12/2024</em>
      </p>
      <ul>
        <li>
          corrige une lenteur observée lors de la recherche dans certains cas.
        </li>
        <li>
          corrige la migration des paramètres de coffres-forts PRO survenus
          après le démarrage de l'application.
        </li>
        <li>
          corrige le délai de verrouillage qui n'utilisait pas les paramètres
          définis au cours d'une précédente session.
        </li>
      </ul>
      {/* 7.10.2 */}
      <h2>
        <LinkToAnchor id="7.10.2">7.10.2</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 29/11/2024</em>
      </p>
      <strong>Export/import amélioré</strong>
      <ul>
        <li>export/import XLSX</li>
        <li>export/import JSON</li>
        <li>export PDF</li>
        <li>
          tri des entrées par chemin, puis titre, puis login dans les exports
          générés
        </li>
      </ul>
      <strong>Recherche améliorée</strong>
      <ul>
        <li>la recherche exclue désormais le champ login par défaut</li>
        <li>
          la recherche avancée permet désormais de sélectionner les champs de
          recherche (y compris les login et les notes)
        </li>
        <li>
          la recherche reconnaît désormais l'utilisation du caractère '/' comme
          séparateur de dossiers
        </li>
      </ul>
      <strong>Améliorations pour l'extension de navigateur</strong>
      <ul>
        <li>
          Ajoute une deuxième méthode de configuration pour l'extension de
          navigateur, sans utiliser le lien d'application (à partir de la
          version 1.2.0 de l'extension).
        </li>
        <li>
          Permet l'affichage des codes TOTP dans l'extension de navigateur (à
          partir de la version 1.2.0 de l'extension).
        </li>
      </ul>
      <strong>Autres améliorations</strong>
      <ul>
        <li>
          Les fonctionnalités utilisant les liens d'application (configuration
          d'une extension de navigateur, appairage d'un coffre-fort perso,
          ouverture d'un lien de configuration TOTP, acceptation d'une
          invitation d'un contact de confiance perso, import d'un compte
          connecté)
          <ul>
            <li>
              ne demandent plus le déverrouillage du coffre-fort si
              l'utilisateur choisit le coffre déjà déverrouillé ;
            </li>
            <li>
              ne verrouillent plus le coffre-fort si l'utilisateur annule
              l'action ;
            </li>
            <li>
              et conservent le coffre-fort sélectionné dans l'état déverrouillé
              après la fin de l'action.
            </li>
          </ul>
        </li>
        <li>
          Le changement de mot de passe est désormais autorisable par biométrie.
        </li>
        <li>
          Améliore l'outil "nous contacter" renommé en "contacter le support".
        </li>
        <li>
          Corrige la taille maximale des clés TOTP qui était trop courte dans
          certains cas.
        </li>
      </ul>
      <strong>Changements techniques</strong>
      <ul>
        <li>Perte de compatibilité avec Windows 8.</li>
        <li>Améliore la gestion des erreurs et des logs.</li>
      </ul>
      {/* 7.9.0 */}
      <h2>
        <LinkToAnchor id="7.9.0">7.9.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 04/10/2024</em>
      </p>
      <strong>Nouveautés</strong>
      <ul>
        <li>
          L'application prend en compte un nouveau paramètre administrateur pour
          désactiver l'affichage de la popup de mise-à-jour.
        </li>
        <li>
          Version 1.1.0 de l'application sur Safari (voir les{" "}
          <Link href="https://upsignon.eu/resources/release-notes/extension">
            notes associées
          </Link>
          )
        </li>
        <li>
          Le bouton "Nous contacter" permet désormais également d'envoyer les
          logs anonymisés de l'application.
        </li>
      </ul>
      <strong>Correctifs</strong>
      <ul>
        <li>
          L'avertissement "mode hors-ligne" s'affiche désormais aussi quand
          l'application est connectée à internet mais ne parvient pas à
          communiquer avec le serveur.
        </li>
        <li>
          Corrige un problème de fréquence d'affichage de la popup de
          mise-à-jour sur macOS.
        </li>
        <li>
          Évite le blocage de l'application en cas d'erreur de mise-à-jour
          (Windows).
        </li>
      </ul>
      {/* 7.8.5 */}
      <h2>
        <LinkToAnchor id="7.8.5">7.8.5 (Linux uniquement)</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 04/09/2024</em>
      </p>
      <strong>Correctif</strong>
      <ul>
        <li>
          Corrige un bug empêchant la connexion des extensions de navigateur sur
          Linux
        </li>
      </ul>
      {/* 7.8.4 */}
      <h2>
        <LinkToAnchor id="7.8.4">7.8.4</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 03/07/2024</em>
      </p>
      <strong>Nouveautés</strong>
      <ul>
        <li>
          Ajout d’un lien et d’une popup pour proposer aux utilisateurs de noter
          l’application
        </li>
      </ul>
      <strong>Correctifs</strong>
      <ul>
        <li>
          (PRO) correction des statistiques de nombre de mots de passe dupliqués
          envoyés à la console de supervision
        </li>
        <li>
          (Windows) correction d’un crash dû à la non reconnaissance des
          informations de l’appareil sur certains PC Windows (cas rare)
        </li>
        <li>
          UpSignOn (Windows) correction d’un crash au démarrage de l’application
          sur certains PC Windows (cas très rare)
        </li>
      </ul>
      {/* 7.8.0 */}
      <h2>
        <LinkToAnchor id="7.8.0">7.8.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 17/06/2024</em>
      </p>
      <strong>Changement cassant</strong>
      <ul>
        <li>
          fin de compatibilité avec la v5 : la migration des données depuis la
          v5 n’est plus disponible.
        </li>
      </ul>
      <strong>Correctifs</strong>
      <ul>
        <li>
          correction d’un problème empêchant l’ajout d’un compte depuis
          l’extension de navigateur lorsque le coffre-fort contient une url
          incomplète
        </li>
      </ul>
      {/* 7.7.2 */}
      <h2>
        <LinkToAnchor id="7.7.2">7.7.2</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 3/06/2024</em>
      </p>
      <strong>Correctifs</strong>
      <ul>
        <li>correction d’un bug sur l’extension Safari</li>
        <li>
          correction de l’import CSV et XML qui pouvait générer des doublons de
          dossiers et des déplacements d’éléments entre dossiers de même nom
        </li>
        <li>correction d’un bug empêchant la suppression de coffre-fort</li>
        <li>
          correction d’un bug sur Linux empêchant l’enrolement de nouveaux
          appareils
        </li>
        <li>correction du format accepté pour la saisie d’une clé TOTP</li>
      </ul>

      {/* 7.7.1 */}
      <h2>
        <LinkToAnchor id="7.7.1">7.7.1</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 21/05/2024</em>
      </p>
      <strong>Nouveautés</strong>
      <ul>
        <li>
          pré-configuration par GPO de l’URL de configuration d’un coffre-fort
          PRO
        </li>
        <li>
          import KeePass via fichier XML : cet import permet de récupérer
          l’arborescence depuis KeePass, ce qui n’était pas possible avec
          l’import CSV
        </li>
        <li>
          détection de ChromeOS (l’appareil s’affichera comme un ChromeOS au
          lieu d’un Android)
        </li>
      </ul>
      <strong>Correctifs</strong>
      <ul>
        <li>corrige un problème de verrouillage automatique intempestif</li>
      </ul>

      {/* 7.6.0 */}
      <h2>
        <LinkToAnchor id="7.6.0">7.6.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 30/04/2024</em>
      </p>
      <ul>
        <li>
          WINDOWS : gestion des proxies nécessitant une authentification et
          suppression de la possibilité de saisir manuellement les paramètres
          proxies
        </li>
        <li>
          PRO: prise en compte automatique des changements de nom de banque
        </li>
        <li>PRO: prise en compte des redirections de serveur UpSignOn PRO</li>
      </ul>

      {/* 7.5.1 */}
      <h2>
        <LinkToAnchor id="7.5.0">7.5.0 (7.5.1 sur windows)</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 22/04/2024 et 23/04/2024</em>
      </p>
      <strong>Correctif de sécurité</strong>
      <ul>
        <li>
          [PRO] le cache hors-ligne est désormais effacé à la première tentative
          de connexion depuis un appareil révoqué.
        </li>
      </ul>
      <strong>Améliorations</strong>
      <ul>
        <li>
          [PRO] Améliore les métadonnées d’appareil envoyées aux serveurs
          UpSignOn PRO (notamment le type d’installation windows)
        </li>
        <li>
          La saisie des cartes bancaires de type Amex est désormais autorisée
        </li>
        <li>
          [MacOS Safari] met à jour l’extension de navigateur vers la version
          0.11.0
        </li>
        <li>
          Corrige certains cas de non détection automatique du proxy sur windows
        </li>
        <li>
          Supprime les urls “https://” qui s’ajoutaient automatiquement à la
          création des comptes dans les versions précédentes
        </li>
      </ul>
      <strong>Correctifs</strong>
      <ul>
        <li>
          Corrige des cas où l’enregistrement automatique de l’extension de
          navigateur génère un doublon au lieu de mettre à jour le compte
          existant
        </li>
        <li>
          Corrige le verrouillage automatique qui était déclenché à tort lors
          d’une action dans l’extension de navigateur et qui dans certains cas
          verrouillait le coffre-fort sans naviguer vers la page “liste des
          coffres”.
        </li>
        <li>Corrige un problème d’affichage sur les TOTP</li>
      </ul>

      {/* 7.4.1 */}
      <h2>
        <LinkToAnchor id="7.4.1">7.4.1</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée entre le 18/03/2024 et le 19/03/2024</em>
      </p>
      <strong>Nouveautés</strong>
      <ul>
        <li>
          Lors de la désactivation de la protection contre les captures d’écran,
          l’utilisateur est amené à choisir une durée de désactivation (5, 30 ou
          60 minutes).
        </li>
        <li>
          Le verrouillage automatique au verrouillage de la session est
          désormais désactivé par défaut sur l’application de bureau. Il est
          possible de le réactiver dans la page paramètres.
        </li>
      </ul>

      {/* 7.4.0 */}
      <h2>
        <LinkToAnchor id="7.4.0">7.4.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée entre le 11/03/2024 et le 13/03/2024</em>
      </p>
      <strong>Nouveautés</strong>
      <ul>
        <li>
          dans le générateur de mots de passe, l’option “facile à taper” a été
          remplacée par la génération d’une phrase de passe
        </li>
        <li>
          verrouillage automatique des coffres-forts au verrouillage de la
          session windows, et au verrouillage de l’écran sur macOS, iOS et
          Android
        </li>
        <li>
          déclenchement du délai de verrouillage automatique lorsque
          l’application passe en arrière plan (fenêtre fermée) et
          réinitialisation de ce délai à chaque action faite dans l’extension de
          navigateur
        </li>
        <li>possibilité de configurer les paramètres proxy manuellement</li>
        <li>ajout du lien vers les notes de version dans la page paramètres</li>
      </ul>
      <strong>Correctifs</strong>
      <ul>
        <li>
          correction d’un problème empêchant de refermer les fenêtres
          d’instruction pour l’export CSV depuis les navigateurs
        </li>
        <li>
          correction d’un problème d’affichage lorsque la taille de police est
          grossie dans les paramètres systèmes
        </li>
        <li>
          iOS 16- : ajout d’une option sur la page “liste des coffres” pour
          empêcher l’utilisation de la biométrie qui semble poser problème à
          certaines personnes sur iOS16.
        </li>
        <li>
          [technique] ajout d’une fonctionnalité de capture d’erreurs sur
          l’application windows pour aider au déboggage
        </li>
        <li>
          amélioration de la robustesse de la fonctionnalité de mot de passe
          oublié des coffres-forts PERSO
        </li>
      </ul>

      {/* 7.3.1 */}
      <h2>
        <LinkToAnchor id="7.3.1">7.3.1 - 7.3.2 - 7.3.3 (macos)</LinkToAnchor>
      </h2>
      <ul>
        <li>mises-à-jour de l’extension pour Safari</li>
      </ul>

      {/* 7.3.0 */}
      <h2>
        <LinkToAnchor id="7.3.0">7.3.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 9 février 2024</em>
      </p>
      <ul>
        <li>
          MacOS : support pour l’enregistrement automatique via l’extension de
          navigateur pour Safari
        </li>
        <li>
          Android : refonte du système de remplissage automatique intégré qui ne
          fonctionnait pas
        </li>
        <li>
          Windows : système de mise-à-jour de l’application in situ pour la
          version store
        </li>
        <li>
          import CSV :
          <ul>
            <li>
              (desktop) l’application propose de supprimer le fichier CSV après
              son import réussi
            </li>
            <li>
              (mobile) l’application rappelle à l’utilisateur de supprimer le
              fichier CSV après son import réussi
            </li>
            <li>
              android (pro) : les mots de passe d’application sont désormais
              importés avec un titre
            </li>
          </ul>
        </li>
        <li>nouveau filtre pour n’afficher que les éléments partagés</li>
        <li>
          possibilité de plier/déplier tous les dossiers et sous-dossiers d’un
          coup
        </li>
        <li>
          possibilité d’ajouter des CVV de carte bancaire de plus de 3
          caractères
        </li>
        <li>TOTP : les secrets courts sont désormais acceptés</li>
        <li>
          windows : la fenêtre s’ouvre centrée sur l’écran au lieu de collée en
          haut à gauche
        </li>
      </ul>

      {/* 7.2.0 */}
      <h2>
        <LinkToAnchor id="7.2.0">7.2.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 22/12/2023</em>
      </p>
      <strong>Nouveautés</strong>
      <ul>
        <li>Gestion des TOTP</li>
      </ul>
      <strong>Correctifs</strong>
      <ul>
        <li>
          correction du bug critique suivant : la suppression d’un sous-dossier
          d’un coffre-fort partagé entraînait la suppression du coffre-fort
          partagé parent
        </li>
        <li>
          correction du lien de mise-à-jour pour les application Windows
          installées par msi
        </li>
        <li>amélioration du message de mise-à-jour</li>
        <li>
          correction du délai de verrouillage d’un coffre après que le délai de
          verrouillage ait été modifié pour un autre coffre
        </li>
      </ul>
      <strong>Autres</strong>
      <ul>
        <li>
          Possibilité d’afficher l’identifiant technique de coffre-fort
          PERSONNEL pour aider au support.
        </li>
        <li>Mise-à-jour des dépendances</li>
        <li>
          Changement du système de navigation (transparent pour les
          utilisateurs)
        </li>
      </ul>

      {/* 7.1.2 */}
      <h2>
        <LinkToAnchor id="7.1.2">7.1.2 (uniquement pour les msi)</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 21/12/2023</em>
      </p>
      <p>
        Corrige le lien de mise-à-jour sur les applications Windows installées
        par msi.
      </p>

      {/* 7.1.1 */}
      <h2>
        <LinkToAnchor id="7.1.1">7.1.1</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 19/12/2023</em>
      </p>
      <p>
        Corrige un cas de blocage d’un coffre-fort PERSO suite à une remigration
        tardive avec certaines conditions particulières (cas rare).
      </p>

      {/* 7.1.0 */}
      <h2>
        <LinkToAnchor id="7.1.0">7.1.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 18/12/2023</em>
      </p>
      <p>
        <em>Equivalente à la version 7.0.17 beta.</em>
      </p>
      <strong>Nouveautés</strong>
      <p>Amélioration du système de partage</p>
      <ul>
        <li>
          possibilité de partager directement un compte, un code ou un dossier
        </li>
        <li>
          possibilité de déplacer un dossier partagé dans un dossier non partagé
        </li>
        <li>ajout d’icônes “groupe“ sur les éléments partagés</li>
        <li>
          possibilité de gérer les propriétaires des éléments partagés dans les
          coffres-forts PERSO
        </li>
      </ul>
      <p>Arborescence</p>
      <ul>
        <li>
          possibilité de créer un compte, un code ou un dossier directement dans
          un dossier
        </li>
        <li>
          nouveau filtre pour cacher les éléments non triés (ceux du dossier
          racine)
        </li>
      </ul>
      <strong>Correctifs</strong>
      <ul>
        <li>support pour les proxys sortants</li>
        <li>correction d’un crash sur iOS 16 et antérieur</li>
        <li>
          correction d’un blocage de l’application au démarrage sur iOS lorsque
          l’utilisateur n’a qu’un seul coffre-fort et que la biométrie est
          activée
        </li>
        <li>
          correction d’un problème d’enregistrement concurrent de fichiers
          pouvant conduire à la perte des paramètres locaux de l’application,
          notamment la configuration de la biométrie et la configuration des
          extensions de navigateur
        </li>
      </ul>
      <strong>Autres</strong>
      <ul>
        <li>amélioration des rapports d’erreur</li>
        <li>
          ajout d’un identifiant d’appareil pour faciliter le support
          utilisateur
        </li>
        <li>
          le serveur local d’extension de navigateur peut désormais s’ouvrir sur
          plusieurs ports pour gérer le cas où le port est déjà utilisé,
          notamment par exemple sur windows RDS
        </li>
        <li>
          amélioration de la rétrocompatibilité future de l’application :
          l’application n’efface plus les informations inconnues présentes dans
          les données (ces informations pourraient typiquement avoir été créées
          par une version plus à jour de l’application)
        </li>
      </ul>
    </section>
  );
}

function ENAppNotes() {
  return (
    <section className={styles.section}>
      {/* 7.21.0 */}
      <h2>
        <LinkToAnchor id="7.21.0">7.21.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 17/12/2026</em>
      </p>
      <ul>
        <li>Passwordless unlock with SSO (PRO vaults)</li>
        <li>Temporary retention of the generated password history</li>
        <li>Possibility to enable the forgotten password procedure by email even when SSO is enabled</li>
        <li>Explicit error message for disabled and archived vaults</li>
        <li>Overhaul of the msi installer and fix for shortcuts breaking at each update</li>
      </ul>
      {/* 7.20.2 */}
      <h2>
        <LinkToAnchor id="7.20.2">7.20.2</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 26/10/2026 (windows only)</em>
      </p>
      <ul>
        <li>Fixes a bug leading to the deletion of the biometric secret.</li>
      </ul>
      {/* 7.20.1 */}
      <h2>
        <LinkToAnchor id="7.20.1">7.20.1</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 21/10/2026 (windows msi only)</em>
      </p>
      <ul>
        <li>Fixes an installation issue on Windows via the MSI 7.20.0</li>
      </ul>
      {/* 7.20.0 */}
      <h2>
        <LinkToAnchor id="7.20.0">7.20.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 14/10/2026</em>
      </p>
      <ul>
        <li>Adds a recycle bin system</li>
        <li>Various minor fixes</li>
      </ul>
      {/* 7.19.1 */}
      <h2>
        <LinkToAnchor id="7.19.1">7.19.1</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 14/09/2026</em>
      </p>
      <ul>
        <li>Minor bug fixes.</li>
      </ul>
      {/* 7.19.0 */}
      <h2>
        <LinkToAnchor id="7.19.0">7.19.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 05/08/2026</em>
      </p>
      <ul>
        <li>Security fixes.</li>
        <li>Shared vaults now synchronize immediately for their new recipients.</li>
        <li>Fixes a crash (black screen) in the application after auto-lock.</li>
        <li>Create new items directly in a folder via new options in the folder menu.</li>
        <li>Improvements and fixes to autofill on Android.</li>
        <li>AppImage delivery for Linux has been discontinued.</li>
      </ul>
      {/* 7.18.0 */}
      <h2>
        <LinkToAnchor id="7.18.0">7.18.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 23/06/2026</em>
      </p>
      <ul>
        <li>New TOTP filter.</li>
        <li>New option to save filter.</li>
        <li>Improves the redirection system post bank migration (PRO).</li>
        <li>Fixes a bug producing a security alert for some users.</li>
        <li>Various technical improvements.</li>
      </ul>
      {/* 7.17.0 */}
      <h2>
        <LinkToAnchor id="7.17.0">7.17.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 03/06/2026</em>
      </p>
      <ul>
        <li>
          Added a new backup account recovery system based on the Shamir
          protocol. Details{" "}
          <Link href="https://upsignon.notion.site/Mot-de-passe-oubli-proc-dure-de-secours-PRO-3198e9b7eb9280ab8636e6dc7b5526e7?pvs=25">
            here
          </Link>
          . Note, this system requires administrator configuration in order to
          be operational.
        </li>
      </ul>
      {/* 7.16.1 */}
      <h2>
        <LinkToAnchor id="7.16.1">7.16.1</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 11/05/2026</em>
      </p>
      <ul>
        <li>
          Fixes a bug preventing the display of data for some users in special
          cases.
        </li>
      </ul>
      {/* 7.16.0 */}
      <h2>
        <LinkToAnchor id="7.16.0">7.16.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 06/05/2026</em>
      </p>
      <strong>Improvements</strong>
      <ul>
        <li>
          Export: the completion message now shows the actual number of items
          imported.
        </li>
        <li>
          Improved SaaS migration: DNS redirects are now handled to enable
          faster shutdown of on‑prem servers after switching over.
        </li>
      </ul>
      <strong>Fixes</strong>
      <ul>
        <li>
          Fixed an issue where pasting into UpSignOn from the clipboard history
          did not work.
        </li>
        <li>Fixed a crash during export with circular dependencies</li>
        <li>
          Fixed an access issue on the “Manage access” page when the vault email
          contained uppercase letters.
        </li>
        <li>
          Fixed an annoying behavior where the search field would auto-select
          itself.
        </li>
        <li>
          The “Offline mode” warning now disappears correctly once connectivity
          is restored.
        </li>
        <li>
          Fixed a sync error when access to a shared vault has been removed.
        </li>
      </ul>
      {/* 7.15.7 */}
      <h2>
        <LinkToAnchor id="7.15.7">7.15.7</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 04/03/2026</em>
      </p>
      <ul>
        <li>
          Duplicates management: only accounts that are strictly identical are
          now considered duplicates. Automatic creation or import still does not
          create duplicates, but manual creation now allows duplicates to be
          created.
        </li>
        <li>
          Fixed a bug related to localhost DNS resolution on certain Windows
          configurations.
        </li>
        <li>Fixed an issue with font display on Windows Server 2016.</li>
      </ul>
      {/* 7.15.3 */}
      <h2>
        <LinkToAnchor id="7.15.3">7.15.3</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 16/02/2026</em>
      </p>
      <ul>
        <li>
          Makes transparent the change of browser extension websocket port at
          app start.
        </li>
        <li>
          Fixes a bug leading to disconnecting the browser extension with secure
          mode activated after a vault synchronisation.
        </li>
      </ul>
      {/* 7.15.1 */}
      <h2>
        <LinkToAnchor id="7.15.1">7.15.1 (7.15.2 on Windows)</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 02/02/2026</em>
      </p>
      <ul>
        <li>Fixes various issues with browser extension statuses</li>
      </ul>
      {/* 7.15.0 */}
      <h2>
        <LinkToAnchor id="7.15.0">7.15.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 21/01/2026</em>
      </p>
      <p>
        <strong>Fixes and improvements</strong>
      </p>
      <ul>
        <li>VPN support on macOS</li>
        <li>Improvements and fixes to browser extension status</li>
        <li>New support contact form</li>
        <li>
          New app screen sharing authorization durations (Windows, iOS, Android)
        </li>
        <li>Ability to stop sharing a folder</li>
        <li>
          Minor bug fixes (crash after copying in some cases, QR code scanning
          on macOS, importing TOTP for some export formats)
        </li>
      </ul>
      {/* 7.14.0 */}
      <h2>
        <LinkToAnchor id="7.14.0">7.14.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 18/11/2025</em>
      </p>
      <p>
        <strong>News</strong>
      </p>
      <ul>
        <li>New design and new logo!</li>
      </ul>
      <p>
        <strong>Fixes</strong>
      </p>
      <ul>
        <li>fixes an issue preventing scroll on the biometry choice modal.</li>
        <li>
          fixes an issue preventing the app update on windows store apps when
          clicking on update inside the app.
        </li>
      </ul>
      <p>Technical improvements</p>
      <p>BREAKING CHANGE! iOS 12 and macOS 10.14 are no longer supported.</p>
      {/* 7.13.1 */}
      <h2>
        <LinkToAnchor id="7.13.1">7.13.1</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 03/11/2025</em>
      </p>
      <p>
        <strong>Fixes</strong>
      </p>
      <ul>
        <li>
          fixes an issue leading to black or white screens in various cases
        </li>
        <li>
          fixes an issue preventing access to the supervision dashboard if the
          associated account is shared in the vault
        </li>
        <li>fixes an issue preventing the addition of PRO vaults on Linux</li>
        <li>show dates and times in local time (instead of UTC time)</li>
        <li>
          non creation of duplicates when added accounts manually and during CSV
          imports
        </li>
        <li>
          possibility to import several access for the supervision dashboard
          into the same vault
        </li>
      </ul>
      <p>
        <strong>News</strong>
      </p>
      <ul>
        <li>annoncing a future design update</li>
      </ul>
      {/* 7.13.0 */}
      <h2>
        <LinkToAnchor id="7.13.0">7.13.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 11/09/2025</em>
      </p>
      <ul>
        <li>PRO: SSO device enrolment</li>
        <li>PRO: SSO master password reset</li>
        <li>WINDOWS: fix app not closing when upgrading</li>
        <li>
          fix note field not being multiline on account and code creation pages
        </li>
        <li>fix master password change form not working</li>
        <li>fix jailbreak/rooted device warning</li>
      </ul>
      {/* 7.12.4 */}
      <h2>
        <LinkToAnchor id="7.12.4">7.12.4</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 30/06/2025</em>
      </p>
      <ul>
        <li>imports totp when exported in XML files as URL</li>
        <li>fixes an issue with some csv formats</li>
        <li>fixes biometry being deactivated at each start</li>
      </ul>
      {/* 7.12.3 */}
      <h2>
        <LinkToAnchor id="7.12.3">7.12.3</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 25/06/2025</em>
      </p>
      <ul>
        <li>
          Adapts the application to default to simple mode for browser extension
          authorization. The user can choose to manually activate the
          strengthened security mode.
        </li>
        <li>
          Improves the browser detection on Windows and adds a button to
          authorize a browser that doesn't appear in the list.
        </li>
        <li>Improves some wordings.</li>
        <li>
          Fixes the trigger to search for app updates on Windows msi apps.
        </li>
      </ul>
      {/* 7.12.2 */}
      <h2>
        <LinkToAnchor id="7.12.2">7.12.1 and 7.12.2</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 13/06/2025</em>
      </p>
      <ul>
        <li>Imports/exports TOTP seeds.</li>
        <li>
          New logo inside the application to announce the acquisition by SEPTEO
          IT SOLUTIONS (previously RG System).
        </li>
        <li>
          New browser extension authorisation system that improves security and
          UX.
        </li>
        <li>
          Allows an optional simplified browser extension authorization
          protocol.
        </li>
      </ul>
      {/* 7.11.0 */}
      <h2>
        <LinkToAnchor id="7.11.0">7.11.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 18/02/2025</em>
      </p>
      <ul>
        <li>
          PRO - Uses a new model of shared vault access levels by adding the
          levels "editor" and "blind" in addition to the previous "owner" and
          "reader" levels.
        </li>
        <li>
          PRO - Applies the maximum and default values of the auto-lock delay
          defined by the administrators from the console.
        </li>
        <li>
          adds a search field in the target folder selection popup when placing
          or moving of an element.
        </li>
        <li>adds explanations for the strength rate of a password.</li>
        <li>fixes display and navigation bugs.</li>
        <li>
          Windows MSI - msi packages now offers a built-in update interface,
          without opening the website.
        </li>
        <li>
          Linux - the app is now only available via snapcraft instead of
          AppImage.
        </li>
      </ul>
      {/* 7.10.6 */}
      <h2>
        <LinkToAnchor id="7.10.6">7.10.6</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 20/01/2025</em>
      </p>
      <ul>
        <li>
          Fix on the MSI package for Windows: opening more than one window of
          the app is no longer possible.
        </li>
      </ul>
      {/* 7.10.5 */}
      <h2>
        <LinkToAnchor id="7.10.5">7.10.5</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 11/12/2024</em>
      </p>
      <ul>
        <li>
          Safari extension 1.2.1 (see the{" "}
          <Link href="https://upsignon.eu/en/resources/release-notes/extension#1.2.1">
            dedicated release notes
          </Link>
          )
        </li>
        <li>fixes an application crash after the update popup is displayed</li>
        <li>
          fixes the automatic reauthentication of PRO vaults during a session
        </li>
        <li>fixes other minor issues</li>
      </ul>
      {/* 7.10.3 */}
      <h2>
        <LinkToAnchor id="7.10.3">7.10.3</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 05/12/2024</em>
      </p>
      <ul>
        <li>fixes a slowness observed while searching in some cases.</li>
        <li>
          fixes the migration of PRO vaults settings that occured after the app
          start.
        </li>
        <li>
          fixes the lock delay that did not reuse the settings configured in a
          previous session.
        </li>
      </ul>
      {/* 7.10.2 */}
      <h2>
        <LinkToAnchor id="7.10.2">7.10.2</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 29/11/2024</em>
      </p>
      <strong>Improved export/import</strong>
      <ul>
        <li>XLSX export/import</li>
        <li>JSON export/import</li>
        <li>PDF export</li>
        <li>
          sort entries by path, then title, then login in generated exports
        </li>
      </ul>
      <strong>Improved search</strong>
      <ul>
        <li>search now excludes login field by default</li>
        <li>
          advanced search now allows to select search fields (including login
          and notes)
        </li>
        <li>
          search now recognizes the use of the '/' character as a folder
          separator
        </li>
      </ul>
      <strong>Browser extension improvements</strong>
      <ul>
        <li>
          Adds a second configuration method for the browser extension, without
          using the application link (starting with extension version 1.2.0).
        </li>
        <li>
          Allows TOTP codes to be displayed in the browser extension (starting
          with extension version 1.2.0).
        </li>
      </ul>
      <strong>Other improvements</strong>
      <ul>
        <li>
          Features that use application links (configuring a browser extension,
          pairing a personal vault, opening a TOTP configuration link, accepting
          an invitation from a personal trusted contact, importing a connected
          account)
          <ul>
            <li>
              no longer ask to unlock the vault if the user chooses the already
              unlocked vault;
            </li>
            <li>no longer lock the vault if the user cancels the action;</li>
            <li>
              and keep the selected vault in the unlocked state after the action
              is completed.
            </li>
          </ul>
        </li>
        <li>Password change can now be authorized biometrically.</li>
        <li>Improves the "contact us" tool renamed to "contact support".</li>
        <li>
          Fixes the maximum size of TOTP keys which was too short in some cases.
        </li>
      </ul>
      <strong>Technical changes</strong>
      <ul>
        <li>Loss of compatibility with Windows 8.</li>
        <li>Improves error and log handling.</li>
      </ul>
      {/* 7.9.0 */}
      <h2>
        <LinkToAnchor id="7.9.0">7.9.0</LinkToAnchor>
      </h2>
      <p>
        <em>Publiée le 04/10/2024</em>
      </p>
      <strong>New features</strong>
      <ul>
        <li>
          The app takes into account a new administrator parameter to prevent
          the display of the update popup.
        </li>
        <li>
          Version 1.1.0 of the Safari extension (see the{" "}
          <Link href="https://upsignon.eu/resources/release-notes/extension">
            associated notes
          </Link>
          )
        </li>
        <li>
          The "Contact us" button now also makes it possible to send anonymised
          app logs.
        </li>
      </ul>
      <strong>Fixes</strong>
      <ul>
        <li>
          The "Offline mode" warning now also displays when the application is
          connected to the internet but cannot communicate with the server.
        </li>
        <li>
          Fixes an issue with the frequency of display of the update popup on
          macOS.
        </li>
        <li>
          Prevents the blocking of the application in case of update error
          (Windows).
        </li>
      </ul>
      {/* 7.8.5 */}
      <h2>
        <LinkToAnchor id="7.8.5">7.8.5 (Linux only)</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 04/09/2024</em>
      </p>
      <strong>Fix</strong>
      <ul>
        <li>Fixes a bug preventing browser extension connection on Linux</li>
      </ul>
      {/* 7.8.4 */}
      <h2>
        <LinkToAnchor id="7.8.4">7.8.4</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 02/07/2024</em>
      </p>
      <strong>New feature</strong>
      <ul>
        <li>Add a link and a popup to suggest users to rate the app</li>
      </ul>
      <strong>Fixes</strong>
      <ul>
        <li>
          (PRO) correction of statistics for the number of duplicate passwords
          sent to the monitoring console
        </li>
        <li>
          (Windows) fixed a crash due to not recognizing device information on
          some Windows PCs (rare case)
        </li>
        <li>
          (Windows) fixed a crash at application start on certain Windows PCs
          (very rare case)
        </li>
      </ul>
      {/* 7.8.0 */}
      <h2>
        <LinkToAnchor id="7.8.0">7.8.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 17/06/2024</em>
      </p>
      <strong>Breaking change</strong>
      <ul>
        <li>
          end of compatibility with v5: data migration from v5 is no longer
          available.
        </li>
      </ul>
      <strong>Fixes</strong>
      <ul>
        <li>
          fixes a problem preventing an account from being added from the
          browser extension when the vault contains an incomplete url.
        </li>
      </ul>
      {/* 7.7.2 */}
      <h2>
        <LinkToAnchor id="7.7.2">7.7.2</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 3/06/2024</em>
      </p>
      <strong>Fixes</strong>
      <ul>
        <li>fixes a bug on the Safari extension</li>
        <li>
          fixes CSV and XML import which could generate duplicate folders and
          movement of elements between folders of the same name
        </li>
        <li>fixe sa bug preventing vault deletion</li>
        <li>fixes a bug on Linux preventing the enrollment of new devices</li>
        <li>fixes the accepted format for entering a TOTP key</li>
      </ul>
      {/* 7.7.1 */}
      <h2>
        <LinkToAnchor id="7.7.1">7.7.1</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 21/05/2024</em>
      </p>
      <strong>New features</strong>
      <ul>
        <li>GPO pre-configuration of the configuration URL of a PRO vault</li>
        <li>
          KeePass import via XML file: this import allows you to retrieve the
          tree structure from KeePass, which was not possible with CSV import
        </li>
        <li>
          ChromeOS detection (device will show as ChromeOS instead of Android)
        </li>
      </ul>
      <strong>Fixes</strong>
      <ul>
        <li>fixes an unexpected auto-locking issue</li>
      </ul>
      {/* 7.6.0 */}
      <h2>
        <LinkToAnchor id="7.6.0">7.6.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 30/04/2024</em>
      </p>
      <ul>
        <li>
          WINDOWS: management of proxies requiring authentication and removal of
          the possibility of typing proxy settings manually
        </li>
        <li>PRO: automatic taking into account of bank name changes</li>
        <li>PRO: support for UpSignOn PRO server redirects</li>
      </ul>
      {/* 7.5.1 */}
      <h2>
        <LinkToAnchor id="7.5.1">7.5.0 (7.5.1 for Windows)</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 22/04/2024 and 23/04/2024</em>
      </p>
      <strong>Security fixes</strong>
      <ul>
        <li>
          [PRO] offline cache is now cleared on the first login attempt from a
          revoked device
        </li>
      </ul>
      <strong>Improvements</strong>
      <ul>
        <li>
          [PRO] improves device metadata sent to UpSignOn PRO servers (including
          windows installation type)
        </li>
        <li>the entry of Amex type bank cards is now authorized</li>
        <li>[MacOS Safari] updates browser extension to version 0.11.0</li>
        <li>[Windows] fixes certain cases of non-automatic proxy detection</li>
        <li>
          removes the “https://” urls which were automatically added when
          creating accounts in previous versions
        </li>
      </ul>
      <strong>Fixes</strong>
      <ul>
        <li>
          fixes cases where the browser extension auto-save results in account
          duplications instead of account update
        </li>
        <li>
          fixes auto-lock that was incorrectly triggered during an action in the
          extension browser and which in some cases locked the vault without
          navigating to the “vault list“ page.
        </li>
        <li>fixes a display problem on TOTP</li>
      </ul>
      {/* 7.4.1 */}
      <h2>
        <LinkToAnchor id="7.4.1">7.4.1</LinkToAnchor>
      </h2>
      <p>
        <em>Published between 18/03/2024 and 19/03/2024</em>
      </p>
      <strong>New features</strong>
      <ul>
        <li>
          When disabling screenshot protection, the user is prompted to choose a
          deactivation duration (5, 30 or 60 minutes).
        </li>
        <li>
          Auto-lock on session lock is now disabled by default on the desktop
          app. It is possible to reactivate it in the settings page.
        </li>
      </ul>
      {/* 7.4.0 */}
      <h2>
        <LinkToAnchor id="7.4.0">7.4.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published between 11/03/2024 and 13/03/2024</em>
      </p>
      <strong>New features</strong>
      <ul>
        <li>
          in the password generator, the “easy to type” option has been replaced
          by generating a passphrase
        </li>
        <li>
          automatic locking of vaults on windows session lock and on screen lock
          on macOS, iOS and Android
        </li>
        <li>
          triggering of the automatic lock delay when the application goes into
          the background (window closed) and resetting of this delay for each
          action made in the browser extension
        </li>
        <li>possibility to configure proxy settings manually</li>
        <li>added link to release notes in settings page</li>
      </ul>
      <strong>Fixes</strong>
      <ul>
        <li>
          fixes a problem preventing the instruction popups for CSV export from
          browsers from being closed
        </li>
        <li>
          fixes a display problem when the font size is enlarged in the system
          settings
        </li>
        <li>
          iOS 16-: adds an option on the ”vault list” page to prevent the use of
          biometrics which seems to create a problem for some people on iOS16.
        </li>
        <li>
          [technical] adds error catching functionality to the Windows
          application to help with debugging
        </li>
        <li>
          improves the robustness of the forgotten password functionality of
          PERSO vaults
        </li>
      </ul>
      {/* 7.3.1 */}
      <h2>
        <LinkToAnchor id="7.3.1">7.3.1 - 7.3.2 - 7.3.3 (macos)</LinkToAnchor>
      </h2>
      <ul>
        <li>Safari extension updates</li>
      </ul>
      {/* 7.3.0 */}
      <h2>
        <LinkToAnchor id="7.3.0">7.3.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 9/02/2024</em>
      </p>
      <ul>
        <li>
          MacOS: support for automatic saving via browser extension for Safari
        </li>
        <li>
          Android: rewrite of the built-in autofill system that did not work
        </li>
        <li>
          Windows: in-situ application update system for the store version
        </li>
        <li>
          CSV import:
          <ul>
            <li>
              (desktop) the application offers to delete the CSV file after its
              successful import
            </li>
            <li>
              (mobile) the application reminds the user to delete the CSV file
              after its successful import
            </li>
            <li>Android (pro): app passwords are now imported with a title</li>
          </ul>
        </li>
        <li>new filter to only display shared items</li>
        <li>
          possibility of folding/unfolding all folders and sub-folders at once
        </li>
        <li>possibility of adding bank card CVVs of more than 3 characters</li>
        <li>TOTP: short secrets are now accepted</li>
        <li>
          Windows: the window opens centered on the screen instead of stuck to
          the top left
        </li>
      </ul>
      {/* 7.2.0 */}
      <h2>
        <LinkToAnchor id="7.2.0">7.2.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 22/12/2023</em>
      </p>
      <strong>New features</strong>
      <ul>
        <li>TOTP management</li>
      </ul>
      <strong>Fixes</strong>
      <ul>
        <li>
          fixes the following critical bug: deleting a subfolder of a shared
          vault resulted in the removing of the parent shared vault
        </li>
        <li>fixes update link for Windows applications installed by msi</li>
        <li>improves update message</li>
        <li>
          fixes the lock delay of a vault after the lock delay was changed on
          another vault
        </li>
      </ul>
      <strong>Others</strong>
      <ul>
        <li>
          Ability to display the PERSONAL vault technical ID to assist with
          support.
        </li>
        <li>Updates dependencies</li>
        <li>Changes the navigation system (transparent for users)</li>
      </ul>
      {/* 7.1.2 */}
      <h2>
        <LinkToAnchor id="7.1.2">7.1.2 (only for msi)</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 21/12/2023</em>
      </p>
      <p>Fixes the update ling on Windows for apps installed via msi.</p>
      {/* 7.1.1 */}
      <h2>
        <LinkToAnchor id="7.1.1">7.1.1</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 19/12/2023</em>
      </p>
      <p>
        Fixes a case of blocking of a PERSO vault following a late remigration
        under certain special conditions (rare case).
      </p>
      {/* 7.1.0 */}
      <h2>
        <LinkToAnchor id="7.1.0">7.1.0</LinkToAnchor>
      </h2>
      <p>
        <em>Published on 18/12/2023</em>
      </p>
      <p>
        <em>Equivalent to beta version 7.0.17</em>
      </p>
      <strong>New features</strong>
      <p>Improvement of the sharing system</p>
      <ul>
        <li>possibility to directly share an account, a code or a folder</li>
        <li>possibility to move a shared folder to a non-shared folder</li>
        <li>addition of “group” icons to shared elements</li>
        <li>
          possibility to manage the owners of shared items in PERSO vaults
        </li>
      </ul>
      <p>Tree</p>
      <ul>
        <li>
          possibility of creating an account, a code or a folder directly in a
          folder
        </li>
        <li>new filter to hide unsorted items (those in the root folder)</li>
      </ul>
      <strong>Fixes</strong>
      <ul>
        <li>support for outbound proxies</li>
        <li>fixes a crash on iOS 16 and earlier</li>
        <li>
          fixes an app crash on startup on iOS when user only has one vault and
          biometrics is enabled
        </li>
        <li>
          fixes an issue with concurrent file saving that could lead to loss of
          local app settings, including biometrics setup and browser extensions
          setup
        </li>
      </ul>
      <strong>Other</strong>
      <ul>
        <li>improves error reporting</li>
        <li>adds device identifier to facilitate user support</li>
        <li>
          the local browser extension server can now open on multiple ports to
          handle the case where the port is already used, in particular for
          example on Windows RDS
        </li>
        <li>
          improvement of future backward compatibility of the application: the
          application no longer erases unknown information present in the data
          (this information could typically have been created by a more
          up-to-date version of the application)
        </li>
      </ul>
    </section>
  );
}
