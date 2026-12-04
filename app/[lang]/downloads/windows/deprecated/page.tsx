import { Metadata } from "next";
import Link from "next/link";
import styles from "../page.module.css";
import { CodeBlock } from "../../../components/codeBlock/codeBlock";
import { LinkToAnchor } from "../../../components/linkToAnchor/linkToAnchor";
import { PlatformWarningIcon } from "../../../features/availabilityIcons";
import { localizedLink } from "../../../components/localizedLink/LocalizedLink";
import { allMsiVersions, allMsixBundleVersions } from "../../../resources/release-notes/app/versionList";
import {
  gpoConfigContent,
  preConfigDeployScript,
  msiMigrationScript,
  updateScriptFR,
  updateScriptEN,
  msiMigrationScript2,
  firstNewMsiVersion,
  legacyMachineInstallDir,
  legacyUserInstallDir,
  legacyRoamingDir,
  msiDataDir,
  storeDataDir,
  anchors,
  Path,
  LegacyMsiLinks,
  LegacyMsiVersionLists,
  MsixBundleVersionList,
} from "../shared";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const template = {
    alternates: {
      canonical: "https://upsignon.eu/fr/downloads/windows/deprecated",
      languages: {
        fr: "https://upsignon.eu/fr/downloads/windows/deprecated",
        en: "https://upsignon.eu/en/downloads/windows/deprecated",
      },
    },
  };
  const { lang } = await params;
  if (lang === "fr") {
    return {
      title: "Modes d’installation dépréciés - Windows",
      description: "Microsoft Store, msixbundle, anciens MSI et scripts historiques : les modes d’installation d’UpSignOn sur Windows toujours livrés mais dépréciés.",
      ...template,
    };
  } else {
    return {
      title: "Deprecated installation modes - Windows",
      description: "Microsoft Store, msixbundle, legacy MSIs and historical scripts: the UpSignOn installation modes for Windows that are still delivered but deprecated.",
      ...template,
    };
  }
}

export default async function WindowsDeprecatedModesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang === "fr") {
    return <FRWindowsDeprecatedModes />;
  }
  return <ENWindowsDeprecatedModes />;
}

function FRWindowsDeprecatedModes() {
  return (
    <section className={styles.content}>
      <div className={styles.backArrow}>
        <span>&lt; </span>
        <Link href={localizedLink("fr", "/downloads/windows")}>Téléchargements Windows</Link>
      </div>
      <h1>Modes d’installation dépréciés</h1>

      <h2>
        <LinkToAnchor id={anchors.legacyDownloads}>
          Options de téléchargement historiques (toujours livrées, mais dépréciées)
        </LinkToAnchor>
      </h2>
      <div className={styles.downloadDiffs}>
        <strong>Différences entre les modes de téléchargement</strong>
        <div className={styles.tableContainer}>
          <table>
            <thead>
              <tr>
                <th>Type d’installation</th>
                <th>Compatible GPO</th>
                <th>Mise-à-jour automatique intégrée</th>
                <th>Données locales effacées lors de la désinstallation</th>
                <th>Signature</th>
                <th>Emplacement des données</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Microsoft Store</th>
                <td>NON</td>
                <td rowSpan={2}>OUI</td>
                <td rowSpan={2}>
                  OUI
                  <PlatformWarningIcon />
                </td>
                <td rowSpan={2}>Microsoft</td>
                <td rowSpan={2} className={styles.largeCol}>
                  <Path>{storeDataDir}</Path>
                </td>
              </tr>
              <tr>
                <th>msixbundle</th>
                <td>OUI (mais déprécié)</td>
              </tr>
              <tr>
                <th>MSI</th>
                <td>OUI</td>
                <td>
                  OUI
                  <br />
                  (avec validation manuelle)
                </td>
                <td>NON</td>
                <td>UPSIGNON</td>
                <td className={styles.largeCol}>
                  <Path>{msiDataDir}</Path>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <h3>Téléchargement via le Microsoft Store (déprécié)</h3>
      <Link
        href="https://www.microsoft.com/fr-fr/p/upsignon/9n811tstg52w"
        target="_blank"
        className={styles.buttonLink}
      >
        Microsoft Store
      </Link>

      <h3>Téléchargement msixbundle (déprécié)</h3>
      <details>
        <summary>Voir</summary>
        <p>
          Cette méthode vous permet d’installer le fichier provenant du Microsoft Store sans passer par l’application
          Microsoft Store. Ainsi l’application recevra les mises-à-jour automatiquement.
        </p>
        <Link href="https://app.upsignon.eu/downloads/UpSignOn_latest.zip" download className={styles.buttonLink}>
          UpSignOn_latest.zip
        </Link>
        <div className={styles.msixbundleSteps}>
          <em>Version actuelle : {allMsixBundleVersions[0]}</em>
          <ul>
            <li>Dézippez le fichier UpSignOn_latest.zip</li>
            <li>Exécutez ensuite le script d’installation powershell</li>
            <li>
              Attention, si vous utilisez cette méthode pour le déploiement par GPO, il faut appliquer le script pour
              l’utilisateur et non pour l’ordinateur
            </li>
          </ul>
        </div>
        <MsixBundleVersionList summary="Toutes les versions" />
      </details>

      <h3>Téléchargements MSI (déprécié)</h3>
      <details>
        <summary>Voir</summary>
        <p>
          NB: Vous pouvez installer l’application au niveau de la machine. Les données resteront spécifiques à chaque
          utilisateur et il n’y aura pas de conflit.
        </p>
        <div className={styles.tableContainer}>
          <table className={styles.msiTable}>
            <thead>
              <tr>
                <th>Version d’installation interactive</th>
                <th>Version d’installation admin silencieuse</th>
                <th>Version d’installation utilisateur silencieuse</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>pour les installations manuelles</td>
                <td>pour les GPO</td>
                <td>utilisable pour les GPO mais déconseillée</td>
              </tr>
              <tr>
                <td>
                  installation par défaut dans <br />
                  <Path>{legacyMachineInstallDir}</Path>
                  <br />
                  ou dans
                  <br />
                  <Path>{legacyUserInstallDir}</Path>
                </td>
                <td>
                  installation dans <br />
                  <Path>{legacyMachineInstallDir}</Path>
                </td>
                <td>
                  installation pour l’utilisateur uniquement dans <br />
                  <Path>{legacyUserInstallDir}</Path>
                  <br />
                  <em>
                    Avant la version {firstNewMsiVersion}, cette version installait l’application dans le dossier Roaming
                    :
                  </em>
                  <br />
                  <Path>{legacyRoamingDir}</Path>
                </td>
              </tr>
              <tr>
                <td colSpan={3}>Version actuelle : {allMsiVersions[0]}</td>
              </tr>
              <LegacyMsiLinks label="Plus récent .msi" />
              <LegacyMsiVersionLists summary="Toutes les versions" />
            </tbody>
          </table>
        </div>
      </details>

      <h2>
        <LinkToAnchor id={anchors.legacyScripts}>Scripts legacy (déprécié)</LinkToAnchor>
      </h2>

      <h3>
        <LinkToAnchor id={anchors.gpoAutoUpdate}>Déploiement par GPO (script de mise-à-jour automatique) (déprécié)</LinkToAnchor>
      </h3>
      <details>
        <summary>Voir</summary>
        <p>
          Si vous souhaitez mettre à jour l'application automatiquement par GPO, vous pouvez utiliser ce script pour
          télécharger automatiquement la dernière version de l'application à chaque fois qu'une nouvelle version est
          publiée. Vous pouvez ensuite configurer une tâche quotidienne ou hebdomadaire qui lance ce script. Ensuite
          vous pouvez configurer une GPO qui installe le fichier téléchargé pour tous vos utilisateurs lorsque ce
          fichier change.
        </p>
        <CodeBlock name="upsignon-update.ps1">{updateScriptFR}</CodeBlock>
      </details>

      <h3>
        <LinkToAnchor id={anchors.gpoPreconfig}>Pré-configuration par GPO (déprécié)</LinkToAnchor>
      </h3>
      <details>
        <summary>Voir</summary>
        <p>
          <em>(à partir de la version 7.7.0 de l’application)</em>
        </p>
        <p>
          Pour simplifier la création des coffres-forts par vos utilisateurs, vous pouvez pré-configurer l’URL de
          configuration de votre banque en créant le fichier suivant par GPO :
        </p>
        <ul className={styles.ul}>
          <li>
            cas de l’installation Microsoft Store / .appxbundle, fichier à placer dans :
            <br />
            <Path>{storeDataDir + String.raw`\v6-gpo-configuration.json`}</Path>
          </li>
          <li>
            cas de l’installation .msi, fichier à placer dans :
            <br />
            <Path>{msiDataDir + String.raw`\v6-gpo-configuration.json`}</Path>
          </li>
        </ul>
        <p>Contenu du fichier (à adapter selon votre cas) :</p>
        <CodeBlock name="v6-gpo-configuration.json">{gpoConfigContent}</CodeBlock>
        <p>Le script suivant peut être utilisé pour déployer ce fichier automatiquement (à ajuster avec votre url) :</p>
        <CodeBlock name="upsignonGPO.ps1">{preConfigDeployScript}</CodeBlock>
      </details>

      <h3>
        <LinkToAnchor id={anchors.storeToMsiMigration}>
          Migration vers le package msi (depuis la version store) (déprécié)
        </LinkToAnchor>
      </h3>
      <details>
        <summary>Voir</summary>
        <p>Voici les choses à savoir avant de commencer cette migration :</p>
        <ul className={styles.ul}>
          <li>
            la version store et la version msi de l’application, bien que fonctionnellement identiques et portant le
            même nom, sont du point de vue de Windows des applications différentes.
          </li>
          <li>la version store de l’application stocke ses données dans <Path>{storeDataDir}</Path></li>
          <li>la désinstallation de l’application store entraîne la suppression des données</li>
          <li>la version msi de l’application stocke ses données dans <Path>{msiDataDir}</Path></li>
          <li>
            au lancement de la version msi de l’application, si le dossier <Path>{msiDataDir}</Path> n’existe pas, l’application
            copie les données de <Path>{storeDataDir}</Path> si elles existent vers <Path>{msiDataDir}</Path>
          </li>
          <li>
            Windows ne parvient pas à faire la différence entre les raccourcis de la version store et ceux de la version
            msi.
          </li>
        </ul>
        <p>La procédure idéale de migration est donc</p>

        <ol className={styles.ul}>
          <li>
            exécuter un script qui copie, pour chaque utilisateur, les données de la version store vers le dossier de la
            version msi
          </li>
          <li>désinstaller la version store</li>
          <li>installer la version msi</li>
        </ol>
        <p>Pour l’étape 1. et 2. vous pouvez utiliser ce script powershell à exécuter en tant qu’administrateur :</p>
        <CodeBlock name="upsignonMigrateFromStoreToMsi_Steps_1_2.ps1">{msiMigrationScript}</CodeBlock>
        <p>
          Pour l’étape 3., vous pouvez vous inspirer de ce script en adaptant le numéro de version de l’application et
          le chemin du fichier.
        </p>
        <CodeBlock name="upsignonMigrateFromStoreToMsi_Step_3.ps1">{msiMigrationScript2}</CodeBlock>
      </details>
    </section>
  );
}

function ENWindowsDeprecatedModes() {
  return (
    <section className={styles.content}>
      <div className={styles.backArrow}>
        <span>&lt; </span>
        <Link href={localizedLink("en", "/downloads/windows")}>Windows downloads</Link>
      </div>
      <h1>Deprecated installation modes</h1>

      <h2>
        <LinkToAnchor id={anchors.legacyDownloads}>
          Historical download options (still delivered, but deprecated)
        </LinkToAnchor>
      </h2>
      <div className={styles.downloadDiffs}>
        <strong>Differences between download modes</strong>
        <div className={styles.tableContainer}>
          <table>
            <thead>
              <tr>
                <th>Type of installation</th>
                <th>GPO compatible</th>
                <th>Built-in auto-update</th>
                <th>Local data cleared during uninstallation</th>
                <th>Signature</th>
                <th>Data location</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Microsoft Store</th>
                <td>NO</td>
                <td rowSpan={2}>YES</td>
                <td rowSpan={2}>
                  YES <PlatformWarningIcon />
                </td>
                <td rowSpan={2}>Microsoft</td>
                <td rowSpan={2} className={styles.largeCol}>
                  <Path>{storeDataDir}</Path>
                </td>
              </tr>
              <tr>
                <th>msixbundle</th>
                <td>YES (but deprecated)</td>
              </tr>
              <tr>
                <th>MSI</th>
                <td>YES</td>
                <td>
                  YES
                  <br />
                  (with manual validation)
                </td>
                <td>NO</td>
                <td>UPSIGNON</td>
                <td className={styles.largeCol}>
                  <Path>{msiDataDir}</Path>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <h3>Download via Microsoft Store (deprecated)</h3>
      <Link
        href="https://www.microsoft.com/fr-fr/p/upsignon/9n811tstg52w"
        target="_blank"
        className={styles.buttonLink}
      >
        Microsoft Store
      </Link>

      <h3>msixbundle download (deprecated)</h3>
      <details>
        <summary>View</summary>
        <p>
          This method allows you to install the file from the Microsoft Store without going through the Microsoft Store
          application. So the application will receive updates automatically.
        </p>
        <Link href="https://app.upsignon.eu/downloads/UpSignOn_latest.zip" download className={styles.buttonLink}>
          UpSignOn_latest.zip
        </Link>
        <div className={styles.msixbundleSteps}>
          <em>Current version: {allMsixBundleVersions[0]}</em>
          <ul>
            <li>Unzip the UpSignOn_latest.zip file</li>
            <li>Then run the powershell installation script</li>
            <li>
              Please note, if you use this method for GPO deployment, you must apply the script to the user and not for
              the computer
            </li>
          </ul>
        </div>
        <MsixBundleVersionList summary="All versions" />
      </details>

      <h3>MSI Downloads (deprecated)</h3>
      <details>
        <summary>View</summary>
        <p>
          NB: You can install the application at machine level. The data will remain specific to each user and there
          will be no conflict.
        </p>
        <div className={styles.tableContainer}>
          <table className={styles.msiTable}>
            <thead>
              <tr>
                <th>Interactive installation version</th>
                <th>Silent admin install version</th>
                <th>Silent user install version</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>for manual installations</td>
                <td>for GPOs</td>
                <td>usable for GPOs but not advised</td>
              </tr>
              <tr>
                <td>
                  default installation in <br />
                  <Path>{legacyMachineInstallDir}</Path>
                  <br />
                  or in
                  <br />
                  <Path>{legacyUserInstallDir}</Path>
                </td>
                <td>
                  installation in <br />
                  <Path>{legacyMachineInstallDir}</Path>
                </td>
                <td>
                  installation for user only in <br />
                  <Path>{legacyUserInstallDir}</Path>
                  <br />
                  <em>
                    Before version {firstNewMsiVersion}, this version installed the application in the Roaming folder:
                  </em>
                  <br />
                  <Path>{legacyRoamingDir}</Path>
                </td>
              </tr>
              <tr>
                <td colSpan={3}>Current version: {allMsiVersions[0]}</td>
              </tr>
              <LegacyMsiLinks label="Latest.msi" />
              <LegacyMsiVersionLists summary="All versions" />
            </tbody>
          </table>
        </div>
      </details>

      <h2>
        <LinkToAnchor id={anchors.legacyScripts}>Legacy scripts (deprecated)</LinkToAnchor>
      </h2>

      <h3>
        <LinkToAnchor id={anchors.gpoAutoUpdate}>GPO deployment (auto update script) (deprecated)</LinkToAnchor>
      </h3>
      <details>
        <summary>View</summary>
        <p>
          If you wish to automatically update the app by GPO, you can use this script to automatically download the
          latest version of the app each time a new release is published. Add a task to launch this script every day or
          week, then add a GPO to install the downloaded app for all your users when the file changes.
        </p>
        <CodeBlock name="upsignon-update.ps1">{updateScriptEN}</CodeBlock>
      </details>

      <h3>
        <LinkToAnchor id={anchors.gpoPreconfig}>Pre-configuration by GPO (deprecated)</LinkToAnchor>
      </h3>
      <details>
        <summary>View</summary>
        <p>
          <em>(from version 7.7.0 of the application)</em>
        </p>
        <p>
          To simplify the creation of vaults by your users, you can pre-configure your bank’s configuration URL by
          creating the following file per GPO:
        </p>
        <ul className={styles.ul}>
          <li>
            case of Microsoft Store / .appxbundle installation, file to be placed in:
            <br />
            <Path>{storeDataDir + String.raw`\v6-gpo-configuration.json`}</Path>
          </li>
          <li>
            case of .msi installation, file to be placed in:
            <br />
            <Path>{msiDataDir + String.raw`\v6-gpo-configuration.json`}</Path>
          </li>
        </ul>
        <p>Content of the file (to be adapted according to your case):</p>
        <CodeBlock name="v6-gpo-configuration.json">{gpoConfigContent}</CodeBlock>
        <p>The following script can be used to deploy this file automatically (to be adjusted with your url):</p>
        <CodeBlock name="upsignonGPO.ps1">{preConfigDeployScript}</CodeBlock>
      </details>

      <h3>
        <LinkToAnchor id={anchors.storeToMsiMigration}>
          Migrating to the msi package (from the store version) (deprecated)
        </LinkToAnchor>
      </h3>
      <details>
        <summary>View</summary>
        <p>Here are the things to know before starting this migration:</p>
        <ul className={styles.ul}>
          <li>
            the store version and the msi version of the application, although functionally identical and bearing the
            same name, are from Windows point of view different applications.
          </li>
          <li>the store version of the application stores its data in <Path>{storeDataDir}</Path></li>
          <li>uninstalling the app store results in data deletion</li>
          <li>the msi version of the application stores its data in <Path>{msiDataDir}</Path></li>
          <li>
            when launching the msi version of the application, if the <Path>{msiDataDir}</Path> folder does not exist, the
            application copies the data from <Path>{storeDataDir}</Path> if they exist to <Path>{msiDataDir}</Path>
          </li>
          <li>Windows cannot tell the difference between store version and version shortcuts msi.</li>
        </ul>
        <p>The ideal migration procedure is therefore</p>

        <ol className={styles.ul}>
          <li>
            execute a script which copies, for each user, the data from the version store to the folder of the msi
            version
          </li>
          <li>uninstall store version</li>
          <li>install msi version</li>
        </ol>
        <p>For step 1. and 2. you can use this powershell script to run as administrator:</p>
        <CodeBlock name="upsignonMigrateFromStoreToMsi_Steps_1_2.ps1">{msiMigrationScript}</CodeBlock>
        <p>
          For step 3., you can take inspiration from this script by adapting the version number of the application and
          the file path.
        </p>
        <CodeBlock name="upsignonMigrateFromStoreToMsi_Step_3.ps1">{msiMigrationScript2}</CodeBlock>
      </details>
    </section>
  );
}
