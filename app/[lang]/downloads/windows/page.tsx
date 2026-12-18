import { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";
import { LinkToAnchor } from "../../components/linkToAnchor/linkToAnchor";
import { localizedLink } from "../../components/localizedLink/LocalizedLink";
import { allMsiVersions } from "../../resources/release-notes/app/versionList";
import {
  anchors,
  AnchorRef,
  machineMsiDownloadUrl,
  machineMsiFileName,
  ScopedMsiVersionList,
  userMsiDownloadUrl,
  userMsiFileName,
} from "./shared";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const template = {
    alternates: {
      canonical: "https://upsignon.eu/fr/downloads/windows",
      languages: {
        fr: "https://upsignon.eu/fr/downloads/windows",
        en: "https://upsignon.eu/en/downloads/windows",
      },
    },
  };
  const { lang } = await params;
  if (lang === "fr") {
    return {
      title: "Téléchargements - Windows",
      description: "Tous les liens et informations utiles pour télécharger et installer UpSignOn sur Windows.",
      ...template,
    };
  } else {
    return {
      title: "Downloads - Windows",
      description: "All links and useful information to download and install UpSignOn on Windows.",
      ...template,
    };
  }
}

export default async function WindowsAllDownloadsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang === "fr") {
    return <FRWindowsAllDownloadPage />;
  }
  return <ENWindowsAllDownloadPage />;
}

function FRWindowsAllDownloadPage() {
  return (
    <section className={styles.content}>
      <div className={styles.backArrow}>
        <span>&lt; </span>
        <Link href={localizedLink("fr", "/downloads")}>Téléchargements</Link>
      </div>
      <h1>Téléchargements, déploiement et pré-configuration Windows</h1>

      {/* 1. Téléchargement */}
      <h2>
        <LinkToAnchor id={anchors.downloads}>Téléchargement</LinkToAnchor>
      </h2>
      <p>
        <strong>PC 64 bits uniquement.</strong> Version actuelle : {allMsiVersions[0]}. Deux programmes d’installation
        sont disponibles, selon que l’application est installée pour vous seul ou pour tous les utilisateurs de
        l’ordinateur.
      </p>
      <div className={styles.recommendation}>
        <h3>Installation pour votre compte (recommandée)</h3>
        <p>
          <Link href={userMsiDownloadUrl} download className={styles.buttonLink}>
            Télécharger {userMsiFileName}
          </Link>
        </p>
        <p>
          <strong>Aucun droit administrateur nécessaire.</strong> UpSignOn est installé dans votre profil Windows
          uniquement. Double-cliquez sur le fichier, acceptez la licence puis cliquez sur « Installer ».
        </p>
        <ScopedMsiVersionList suffix="user-installer" summary="Toutes les versions" />
      </div>
      <div className={styles.recommendation}>
        <h3>Installation pour tous les utilisateurs de l’ordinateur</h3>
        <p>
          <Link href={machineMsiDownloadUrl} download className={styles.buttonLink}>
            Télécharger {machineMsiFileName}
          </Link>
        </p>
        <p>
          <strong>Droits administrateur nécessaires</strong> : Windows les demande au moment d’installer (invite UAC
          standard, également accordée par les outils de gestion des privilèges comme Admin by Request). Une seule
          installation pour tous les comptes de l’ordinateur ; elle remplace les installations faites pour un seul
          utilisateur, dont les données sont conservées. C’est le programme d’installation à utiliser pour un{" "}
          <AnchorRef to={localizedLink("fr", "/downloads/windows/script-deployment")}>déploiement par script</AnchorRef>{" "}
          (GPO, Intune, SCCM).
        </p>
        <ScopedMsiVersionList suffix="machine-installer" summary="Toutes les versions" />
      </div>
      <p>
        Les données de l’application restent propres à chaque utilisateur, quel que soit le mode d’installation. Si
        UpSignOn est déjà installé pour tous les utilisateurs de l’ordinateur, l’installation pour votre compte est
        refusée : mettez à jour l’installation existante avec {machineMsiFileName}.
      </p>
      <p>
        Une installation pour tous les utilisateurs faite avec l’ancien programme d’installation (version 7.20 ou
        antérieure) peut ne pas réussir sa mise à jour automatique quand les droits d’administrateur sont accordés par
        un outil de gestion des privilèges (Admin by Request…) : un message le signale. Installez alors une fois{" "}
        {machineMsiFileName} à la main ; les mises à jour suivantes seront de nouveau automatiques.
      </p>

      <div className={styles.pageLinks}>
        <Link className={styles.pageLink} href={localizedLink("fr", "/downloads/windows/script-deployment")}>
          <strong>Pour un déploiement par script</strong>
          <span>Options du MSI, scénarios et scripts de déploiement (GPO), emplacements, signature.</span>
        </Link>
        <Link className={styles.pageLink} href={localizedLink("fr", "/downloads/windows/deprecated")}>
          <strong>Modes d’installation dépréciés</strong>
          <span>
            Microsoft Store, msixbundle, anciens MSI (dont UpSignOn-latest-installer.msi, installation au choix) et
            scripts historiques, toujours livrés mais dépréciés.
          </span>
        </Link>
        <Link className={styles.pageLink} href={localizedLink("fr", "/downloads/windows/uninstall")}>
          <strong>Désinstallation</strong>
          <span>Effacement des données locales, désinstallation à la main ou par script (msiexec, PowerShell).</span>
        </Link>
      </div>
    </section>
  );
}

function ENWindowsAllDownloadPage() {
  return (
    <section className={styles.content}>
      <div className={styles.backArrow}>
        <span>&lt; </span>
        <Link href={localizedLink("en", "/downloads")}>Downloads</Link>
      </div>
      <h1>Windows downloads, deployment, and pre-configuration</h1>

      {/* 1. Download */}
      <h2>
        <LinkToAnchor id={anchors.downloads}>Download</LinkToAnchor>
      </h2>
      <p>
        <strong>64-bit PC only.</strong> Current version: {allMsiVersions[0]}. Two installers are available, depending
        on whether the application is installed for you only or for all the users of the computer.
      </p>
      <div className={styles.recommendation}>
        <h3>Installation for your account (recommended)</h3>
        <p>
          <Link href={userMsiDownloadUrl} download className={styles.buttonLink}>
            Download {userMsiFileName}
          </Link>
        </p>
        <p>
          <strong>No administrator rights needed.</strong> UpSignOn is installed in your Windows profile only.
          Double-click the file, accept the license, then click “Install”.
        </p>
        <ScopedMsiVersionList suffix="user-installer" summary="All versions" />
      </div>
      <div className={styles.recommendation}>
        <h3>Installation for all the users of the computer</h3>
        <p>
          <Link href={machineMsiDownloadUrl} download className={styles.buttonLink}>
            Download {machineMsiFileName}
          </Link>
        </p>
        <p>
          <strong>Administrator rights needed</strong>: Windows asks for them when installing (standard UAC prompt, also
          granted by privilege management tools such as Admin by Request). A single installation for every account of
          the computer; it replaces the installations made for a single user, whose data is kept. This is the installer
          to use for a{" "}
          <AnchorRef to={localizedLink("en", "/downloads/windows/script-deployment")}>scripted deployment</AnchorRef>{" "}
          (GPO, Intune, SCCM).
        </p>
        <ScopedMsiVersionList suffix="machine-installer" summary="All versions" />
      </div>
      <p>
        The application data stays specific to each user, whatever the installation mode. If UpSignOn is already
        installed for all the users of the computer, the installation for your account is refused: update the existing
        installation with {machineMsiFileName}.
      </p>
      <p>
        An installation for all users made with the former installer (version 7.20 or earlier) may fail to update
        automatically when administrator rights are granted by a privilege management tool (Admin by Request…): a
        message says so. Then install {machineMsiFileName} once by hand; later updates will be automatic again.
      </p>

      <div className={styles.pageLinks}>
        <Link className={styles.pageLink} href={localizedLink("en", "/downloads/windows/script-deployment")}>
          <strong>For a scripted deployment</strong>
          <span>MSI options, deployment scenarios and scripts (GPO), locations, signature.</span>
        </Link>
        <Link className={styles.pageLink} href={localizedLink("en", "/downloads/windows/deprecated")}>
          <strong>Deprecated installation modes</strong>
          <span>
            Microsoft Store, msixbundle, legacy MSIs (including UpSignOn-latest-installer.msi, choice of the
            installation mode) and historical scripts, still delivered but deprecated.
          </span>
        </Link>
        <Link className={styles.pageLink} href={localizedLink("en", "/downloads/windows/uninstall")}>
          <strong>Uninstallation</strong>
          <span>Deletion of the local data, manual or scripted uninstallation (msiexec, PowerShell).</span>
        </Link>
      </div>
    </section>
  );
}
