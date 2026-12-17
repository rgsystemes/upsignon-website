import { Metadata } from "next";
import Link from "next/link";
import styles from "../page.module.css";
import { CodeBlock } from "../../../components/codeBlock/codeBlock";
import { PlatformWarningIcon } from "../../../features/availabilityIcons";
import { localizedLink } from "../../../components/localizedLink/LocalizedLink";
import {
  uninstallCommandsFR,
  uninstallCommandsEN,
  ScenarioCommands,
  uninstallScriptFR,
  uninstallScriptEN,
  productCodeScript,
} from "../shared";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const template = {
    alternates: {
      canonical: "https://upsignon.eu/fr/downloads/windows/uninstall",
      languages: {
        fr: "https://upsignon.eu/fr/downloads/windows/uninstall",
        en: "https://upsignon.eu/en/downloads/windows/uninstall",
      },
    },
  };
  const { lang } = await params;
  if (lang === "fr") {
    return {
      title: "Désinstallation - Windows",
      description:
        "Désinstaller UpSignOn sur Windows : à la main ou par script, avec ou sans effacement des données locales.",
      ...template,
    };
  } else {
    return {
      title: "Uninstallation - Windows",
      description: "Uninstall UpSignOn on Windows: manually or by script, with or without deleting the local data.",
      ...template,
    };
  }
}

export default async function WindowsUninstallPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang === "fr") {
    return <FRWindowsUninstall />;
  }
  return <ENWindowsUninstall />;
}

function FRWindowsUninstall() {
  return (
    <section className={styles.content}>
      <div className={styles.backArrow}>
        <span>&lt; </span>
        <Link href={localizedLink("fr", "/downloads/windows")}>Téléchargements Windows</Link>
      </div>
      <h1>Désinstallation</h1>

      <div className={styles.downloadDiffs}>
        <strong>
          <PlatformWarningIcon />
          Attention à l’effacement des données locales
        </strong>
        <p>
          Par défaut, la désinstallation conserve les données locales. Si vous demandez leur suppression, elle est
          irréversible : pour une installation machine, les données de <strong>tous les utilisateurs</strong> de
          l’ordinateur sont supprimées ; pour une installation utilisateur, celles de l’utilisateur courant. Les
          conséquences sont les suivantes :
        </p>
        <ul>
          <li>
            coffres-forts PERSO : le coffre est perdu s’il n’y a pas d’autre appareil synchronisé ni de sauvegarde
            auprès d’un contact de confiance
          </li>
          <li>
            coffres-forts PRO : le coffre est toujours disponible sur le serveur, mais la procédure de mot de passe
            oublié n’est plus utilisable sur cet appareil (jusqu’au prochain enrôlement complet).
          </li>
        </ul>
      </div>

      <h2>Désinstallation à la main</h2>
      <ul className={styles.ul}>
        <li>
          Paramètres Windows &gt; Applications &gt; Applications installées &gt; « UpSignOn by Septeo (msi) » &gt;
          Désinstaller. Les données locales sont conservées.
        </li>
        <li>
          Pour supprimer aussi les données locales : Panneau de configuration &gt; Programmes et fonctionnalités &gt; «
          UpSignOn by Septeo (msi) » &gt; Modifier &gt; Supprimer, puis cochez « Supprimer aussi mes données UpSignOn ».
        </li>
      </ul>

      <h2>Désinstallation par script</h2>
      <p>
        <code>msiexec /x</code> attend le <code>{"{ProductCode}"}</code> du produit installé, qui change à chaque
        version :
      </p>
      <ScenarioCommands commands={uninstallCommandsFR} />
      <p>
        Vous pouvez retrouver le <code>{"{ProductCode}"}</code> avec cette commande PowerShell (colonne{" "}
        <code>PSChildName</code>) :
      </p>
      <CodeBlock name="ProductCode.ps1">{productCodeScript}</CodeBlock>
      <p>Ou utiliser ce script, qui le retrouve et désinstalle l’application :</p>
      <CodeBlock name="upsignon-uninstall.ps1">{uninstallScriptFR}</CodeBlock>
    </section>
  );
}

function ENWindowsUninstall() {
  return (
    <section className={styles.content}>
      <div className={styles.backArrow}>
        <span>&lt; </span>
        <Link href={localizedLink("en", "/downloads/windows")}>Windows downloads</Link>
      </div>
      <h1>Uninstallation</h1>

      <div className={styles.downloadDiffs}>
        <strong>
          <PlatformWarningIcon /> Beware of erasing local data
        </strong>
        <p>
          By default, the uninstallation keeps the local data. If you ask for its deletion, it is irreversible: for a
          per-machine installation, the data of <strong>every user</strong> of the computer is deleted; for a per-user
          installation, the data of the current user. The consequences are the following:
        </p>
        <ul>
          <li>
            PERSO vaults: the vault is lost if there is no other synchronized device or backup from a trusted contact
          </li>
          <li>
            PRO vaults: the vault is still available on the server, but the forgotten password procedure can no longer
            be used on this device (until the next complete enrollment).
          </li>
        </ul>
      </div>

      <h2>Manual uninstallation</h2>
      <ul className={styles.ul}>
        <li>
          Windows Settings &gt; Apps &gt; Installed apps &gt; “UpSignOn by Septeo (msi)” &gt; Uninstall. The local data
          is kept.
        </li>
        <li>
          To also delete the local data: Control Panel &gt; Programs and Features &gt; “UpSignOn by Septeo (msi)” &gt;
          Change &gt; Remove, then check “Also delete my UpSignOn data”.
        </li>
      </ul>

      <h2>Scripted uninstallation</h2>
      <p>
        <code>msiexec /x</code> expects the <code>{"{ProductCode}"}</code> of the installed product, which changes with
        every version:
      </p>
      <ScenarioCommands commands={uninstallCommandsEN} />
      <p>
        You can find the <code>{"{ProductCode}"}</code> with this PowerShell command (<code>PSChildName</code> column):
      </p>
      <CodeBlock name="ProductCode.ps1">{productCodeScript}</CodeBlock>
      <p>Or use this script, which finds it and uninstalls the application:</p>
      <CodeBlock name="upsignon-uninstall.ps1">{uninstallScriptEN}</CodeBlock>
    </section>
  );
}
