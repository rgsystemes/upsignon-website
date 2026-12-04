import { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";
import { LinkToAnchor } from "../../components/linkToAnchor/linkToAnchor";
import { localizedLink } from "../../components/localizedLink/LocalizedLink";
import { allMsiVersions } from "../../resources/release-notes/app/versionList";
import { anchors, AnchorRef } from "./shared";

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
      <div className={styles.recommendation}>
        <p>
          <Link
            href="https://app.upsignon.eu/downloads/UpSignOn-latest-installer.msi"
            download
            className={styles.buttonLink}
          >
            Télécharger UpSignOn-latest-installer.msi
          </Link>
        </p>
        <p>
          <strong>PC 64 bits uniquement.</strong> Version actuelle : {allMsiVersions[0]}
        </p>
        <p>
          Double-cliquez sur le fichier pour lancer l’assistant d’installation. Il vous laisse choisir une installation
          pour tous les utilisateurs de l’ordinateur ou pour vous seul, le dossier d’installation et les raccourcis. Le
          même fichier permet un <AnchorRef to={localizedLink("fr", "/downloads/windows/script-deployment")}>déploiement par script</AnchorRef> (GPO,
          SCCM, Intune).
        </p>
      </div>

      <div className={styles.pageLinks}>
        <Link className={styles.pageLink} href={localizedLink("fr", "/downloads/windows/script-deployment")}>
          <strong>Pour un déploiement par script</strong>
          <span>Options du MSI, scénarios et scripts de déploiement (GPO, SCCM, Intune), emplacements, signature.</span>
        </Link>
        <Link className={styles.pageLink} href={localizedLink("fr", "/downloads/windows/deprecated")}>
          <strong>Modes d’installation dépréciés</strong>
          <span>Microsoft Store, msixbundle, anciens MSI et scripts historiques, toujours livrés mais dépréciés.</span>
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
      <div className={styles.recommendation}>
        <p>
          <Link
            href="https://app.upsignon.eu/downloads/UpSignOn-latest-installer.msi"
            download
            className={styles.buttonLink}
          >
            Download UpSignOn-latest-installer.msi
          </Link>
        </p>
        <p>
          <strong>64-bit PC only.</strong> Current version: {allMsiVersions[0]}
        </p>
        <p>
          Double-click the file to launch the installation wizard. It lets you choose an installation for all the users
          of the computer or for yourself only, the installation folder and the shortcuts. The same file can be used for
          a <AnchorRef to={localizedLink("en", "/downloads/windows/script-deployment")}>scripted deployment</AnchorRef> (GPO, SCCM, Intune).
        </p>
      </div>

      <div className={styles.pageLinks}>
        <Link className={styles.pageLink} href={localizedLink("en", "/downloads/windows/script-deployment")}>
          <strong>For a scripted deployment</strong>
          <span>MSI options, deployment scenarios and scripts (GPO, SCCM, Intune), locations, signature.</span>
        </Link>
        <Link className={styles.pageLink} href={localizedLink("en", "/downloads/windows/deprecated")}>
          <strong>Deprecated installation modes</strong>
          <span>Microsoft Store, msixbundle, legacy MSIs and historical scripts, still delivered but deprecated.</span>
        </Link>
        <Link className={styles.pageLink} href={localizedLink("en", "/downloads/windows/uninstall")}>
          <strong>Uninstallation</strong>
          <span>Deletion of the local data, manual or scripted uninstallation (msiexec, PowerShell).</span>
        </Link>
      </div>
    </section>
  );
}
