import { Metadata } from "next";
import Link from "next/link";
import styles from "../page.module.css";
import { CodeBlock } from "../../../components/codeBlock/codeBlock";
import { PlatformWarningIcon } from "../../../features/availabilityIcons";
import { LinkToAnchor } from "../../../components/linkToAnchor/linkToAnchor";
import { localizedLink } from "../../../components/localizedLink/LocalizedLink";
import {
  firstNewMsiVersion,
  firstScopedMsiVersion,
  machineMsiFileName,
  userMsiFileName,
  scenarioMachineCommand,
  scenarioUserCommand,
  ScenarioCommands,
  gpoInstallScriptFR,
  gpoInstallScriptEN,
  machineInstallDir,
  userInstallDir,
  msiDataDir,
  settingsKey,
  anchors,
  Path,
  AnchorRef,
} from "../shared";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const template = {
    alternates: {
      canonical: "https://upsignon.eu/fr/downloads/windows/script-deployment",
      languages: {
        fr: "https://upsignon.eu/fr/downloads/windows/script-deployment",
        en: "https://upsignon.eu/en/downloads/windows/script-deployment",
      },
    },
  };
  const { lang } = await params;
  if (lang === "fr") {
    return {
      title: "Déploiement par script - Windows",
      description: "Options du MSI, scénarios et scripts de déploiement d’UpSignOn sur Windows (GPO).",
      ...template,
    };
  } else {
    return {
      title: "Scripted deployment - Windows",
      description: "MSI options, deployment scenarios and scripts to deploy UpSignOn on Windows (GPO).",
      ...template,
    };
  }
}

export default async function WindowsScriptDeploymentPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang === "fr") {
    return <FRWindowsScriptDeployment />;
  }
  return <ENWindowsScriptDeployment />;
}

function FRWindowsScriptDeployment() {
  return (
    <section className={styles.content}>
      <div className={styles.backArrow}>
        <span>&lt; </span>
        <Link href={localizedLink("fr", "/downloads/windows")}>Téléchargements Windows</Link>
      </div>
      <h1>Pour un déploiement par script</h1>

      <h2>
        <LinkToAnchor id={anchors.msiOptions}>Options du MSI</LinkToAnchor>
      </h2>
      <p>
        <em>(à partir de la version {firstNewMsiVersion} de l’application)</em>
      </p>
      <p>
        À partir de la version {firstScopedMsiVersion}, deux MSI sont publiés, chacun avec un mode d’installation fixe :
      </p>
      <ul className={styles.ul}>
        <li>
          <code>{machineMsiFileName}</code> : installation machine, pour tous les utilisateurs de l’ordinateur (droits
          administrateur nécessaires). C’est le MSI recommandé pour un parc géré.
        </li>
        <li>
          <code>{userMsiFileName}</code> : installation utilisateur, dans le profil de l’utilisateur qui l’exécute
          (aucun droit administrateur nécessaire).
        </li>
      </ul>
      <p>
        Le MSI s’installe avec <code>msiexec /i {machineMsiFileName}</code> (ou {userMsiFileName}), suivi des options
        standard de Windows Installer (<code>/qn</code> : aucune interface, <code>/norestart</code> : pas de
        redémarrage, <code>/l*v &lt;fichier&gt;</code> : journal détaillé) et des propriétés ci-dessous, sous la forme{" "}
        <code>PROPRIETE=valeur</code>. Toutes les propriétés sont optionnelles : sans aucune propriété, le MSI reprend la
        configuration de l’installation existante.
      </p>

      <h3>Propriétés standard de Windows Installer</h3>
      <ul className={styles.ul}>
        <li className={styles.option}>
          <code>ALLUSERS</code> : inutile avec {machineMsiFileName} et {userMsiFileName}, dont le mode est fixe. Ne
          concerne que <code>UpSignOn-latest-installer.msi</code>, le MSI à installation au choix, toujours publié pour
          les scripts existants mais déprécié : il choisit entre une installation pour tous les utilisateurs de
          l’ordinateur et une installation dans le profil de l’utilisateur.
          <ul>
            <li>
              Valeurs possibles : <code>1</code> : installation machine (droits administrateur nécessaires) ;{" "}
              <code>2</code> avec <code>MSIINSTALLPERUSER=1</code> : installation utilisateur, même depuis un compte
              administrateur.
            </li>
            <li>Valeur par défaut : absente. Le MSI choisit alors lui-même, comme indiqué dans le tableau ci-dessous.</li>
            <li>
              Commentaires : <code>ALLUSERS=2 MSIINSTALLPERUSER=1</code> installe l’application dans le profil de
              l’utilisateur qui lance l’installation (voir les{" "}
              <AnchorRef id={anchors.deploymentExamples}>scénarios</AnchorRef>). Une installation machine retire les
              installations utilisateur de tous les profils de l’ordinateur, sans toucher à leurs données.
            </li>
          </ul>
          <div className={styles.downloadDiffs}>
            <strong>Mode d’installation obtenu selon les propriétés et l’état de l’ordinateur</strong>
            <div className={styles.tableContainer}>
              <table className={styles.leftTable}>
                <thead>
                  <tr>
                    <th>Propriétés</th>
                    <th>Situation</th>
                    <th>Résultat</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th rowSpan={3}>aucune</th>
                    <td>Une installation machine existe déjà</td>
                    <td>L’installation machine est mise à jour (droits administrateur nécessaires)</td>
                  </tr>
                  <tr>
                    <td>
                      Pas d’installation machine, compte administrateur sans installation utilisateur
                    </td>
                    <td>Installation machine</td>
                  </tr>
                  <tr>
                    <td>
                      Pas d’installation machine, autres cas (compte non administrateur, ou installation utilisateur
                      existante)
                    </td>
                    <td>Installation utilisateur (mise à jour si elle existe)</td>
                  </tr>
                  <tr>
                    <th>
                      <code>ALLUSERS=1</code>
                    </th>
                    <td>Dans tous les cas</td>
                    <td>Installation machine (droits administrateur nécessaires)</td>
                  </tr>
                  <tr>
                    <th rowSpan={2}>
                      <code>ALLUSERS=2 MSIINSTALLPERUSER=1</code>
                    </th>
                    <td>Pas d’installation machine</td>
                    <td>Installation utilisateur, même depuis un compte administrateur</td>
                  </tr>
                  <tr>
                    <td>Une installation machine existe déjà</td>
                    <td>
                      Compte administrateur : l’installation machine est mise à jour. Autre compte : installation
                      refusée (code de sortie 1603).
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </li>
        <li className={styles.option}>
          <code>INSTALLDIR</code> (optionnel) : dossier d’installation.
          <ul>
            <li>
              Valeurs possibles : un chemin, par exemple <code>INSTALLDIR="D:\Applications\UpSignOn"</code>.
            </li>
            <li>
              Valeur par défaut : dossier de l’installation existante, sinon voir les{" "}
              <AnchorRef id={anchors.locations}>emplacements</AnchorRef>.
            </li>
            <li>Commentaires : une mise à jour conserve le dossier de l’installation existante.</li>
          </ul>
        </li>
      </ul>

      <h3>Propriétés spécifiques à UpSignOn</h3>
      <ul className={styles.ul}>
        <li className={styles.option}>
          <code>PROCONFIGURL</code> (optionnel) : URL de configuration de votre banque, pré-remplie lorsque
          l’utilisateur crée son coffre-fort PRO.
          <ul>
            <li>
              Valeurs possibles : une URL, par exemple <code>PROCONFIGURL="https://xxx.xx/xx"</code>.
            </li>
            <li>Valeur par défaut : valeur utilisée pour l’installation existante, sinon aucune.</li>
            <li>
              Commentaires : deux méthodes de pré-configuration existent : ce paramètre de commande, ou le fichier{" "}
              <code>v6-gpo-configuration.json</code> (voir{" "}
              <AnchorRef to={localizedLink("fr", "/downloads/windows/deprecated")} id={anchors.gpoPreconfig}>pré-configuration par GPO</AnchorRef>). Si les deux sont présents, le fichier l’emporte. Pour un
              déploiement par script, nous recommandons le paramètre <code>PROCONFIGURL</code>, plus simple à mettre en
              œuvre.
            </li>
          </ul>
        </li>
        <li className={styles.option}>
          <code>AUTO_UPDATE</code> (optionnel) : mises à jour automatiques intégrées.
          <ul>
            <li>
              Valeurs possibles : <code>1</code> : l’application propose les nouvelles versions à l’utilisateur ; pour
              une installation machine, un service Windows (démarrage manuel) les installe sans invite UAC.{" "}
              <code>0</code> : aucune vérification automatique, aucun service de mise à jour.
            </li>
            <li>Valeur par défaut : valeur utilisée pour l’installation existante, sinon 1.</li>
            <li>
              Commentaires : <code>0</code> quand les mises à jour sont apportées par vos déploiements (GPO).
            </li>
          </ul>
        </li>
        <li className={styles.option}>
          <code>CREATE_STARTMENU_SHORTCUT</code> (optionnel) : raccourci dans le menu Démarrer.
          <ul>
            <li>
              Valeurs possibles : <code>1</code> : créé. <code>0</code> : non créé.
            </li>
            <li>Valeur par défaut : valeur utilisée pour l’installation existante, sinon 1.</li>
            <li>
              Commentaires : un raccourci supprimé par l’utilisateur n’est pas recréé par les mises à jour suivantes,
              sauf si la propriété est passée explicitement à <code>1</code>.
            </li>
          </ul>
        </li>
        <li className={styles.option}>
          <code>CREATE_DESKTOP_SHORTCUT</code> (optionnel) : raccourci sur le bureau.
          <ul>
            <li>
              Valeurs possibles : <code>1</code> : créé. <code>0</code> : non créé.
            </li>
            <li>Valeur par défaut : valeur utilisée pour l’installation existante, sinon 1.</li>
            <li>
              Commentaires : même règle que pour le menu Démarrer. Le raccourci d’une installation machine est placé sur
              le bureau public.
            </li>
          </ul>
        </li>
        <li className={styles.option}>
          <code>RUNAPPLICATION</code> (optionnel) : lancement de l’application à la fin de l’installation.
          <ul>
            <li>
              Valeurs possibles : <code>1</code> : lancée. <code>0</code> : non lancée.
            </li>
            <li>Valeur par défaut : case cochée dans l’assistant, 0 en silencieux.</li>
          </ul>
        </li>
      </ul>

      <h2>
        <LinkToAnchor id={anchors.deploymentExamples}>Scénarios et scripts de déploiement</LinkToAnchor>
      </h2>
      <p>
        Les commandes ci-dessous sont utilisables telles quelles dans un script (variante « cmd » pour l’invite de
        commandes et les fichiers .bat, variante « PowerShell » pour PowerShell). Ajoutez-y les propriétés optionnelles
        dont vous avez besoin (<code>AUTO_UPDATE=0</code>, <code>CREATE_DESKTOP_SHORTCUT=0</code>...).
      </p>
      <p>
        Le journal d’installation est écrit dans <code>%TEMP%\UpSignOn-install.log</code> (
        <code>C:\Windows\Temp\UpSignOn-install.log</code> pour l’installation machine). La variable <code>%TEMP%</code>{" "}
        n’est développée que par l’invite de commandes ; dans PowerShell, c’est <code>$env:TEMP</code>, utilisé dans les
        commandes PowerShell ci-dessous. <code>| Out-Null</code> fait attendre la fin de l’installation à PowerShell, qui
        rend sinon la main immédiatement, et renseigne <code>$LASTEXITCODE</code>.
      </p>

      <details className={styles.scenario}>
        <summary><h3>Forcer l’installation au niveau de la machine</h3></summary>
        <p>
          Une seule installation, pour tous les utilisateurs de l’ordinateur. C’est le scénario recommandé pour un parc
          géré. À exécuter avec des droits administrateur ou en tant que SYSTEM (script de démarrage d’ordinateur) :
        </p>
        <ScenarioCommands commands={scenarioMachineCommand} />
        <ul className={styles.ul}>
          <li>
            {machineMsiFileName} fait toujours une installation machine, quel que soit le compte qui exécute la
            commande.
          </li>
          <li>Une installation machine existante est mise à jour.</li>
          <li>
            Les installations utilisateur existantes sont retirées de tous les profils ; leurs données, leurs épingles et
            leur configuration sont conservées.
          </li>
        </ul>
      </details>

      <details className={styles.scenario}>
        <summary><h3>Installer l’application dans le profil de chaque utilisateur</h3></summary>
        <p>
          Une installation utilisateur par utilisateur. À exécuter dans la session de chaque utilisateur (par exemple en
          script d’ouverture de session), que le compte soit administrateur ou non :
        </p>
        <ScenarioCommands commands={scenarioUserCommand} />
        <ul className={styles.ul}>
          <li>
            {userMsiFileName} fait toujours une installation utilisateur, même si le compte est administrateur. Ne
            l’exécutez pas en tant que SYSTEM : l’application serait installée dans le profil du compte SYSTEM.
          </li>
          <li>
            Si une installation machine existe déjà sur l’ordinateur, l’installation utilisateur est refusée (code de
            sortie 1603) : mettez à jour l’installation machine avec {machineMsiFileName}.
          </li>
        </ul>
      </details>

      <details className={styles.scenario}>
        <summary><h3>Mettre à jour l’installation existante en gardant sa configuration</h3></summary>
        <p>
          Exécutez la commande du scénario correspondant au mode de l’installation existante ({machineMsiFileName} pour
          une installation machine, {userMsiFileName} pour une installation utilisateur), sans aucune propriété. Le MSI
          met à jour l’installation existante et reprend :
        </p>
        <ul className={styles.ul}>
          <li>son dossier ;</li>
          <li>
            les valeurs de <code>PROCONFIGURL</code> et <code>AUTO_UPDATE</code> utilisées pour l’installation existante ;
          </li>
          <li>les raccourcis et les épingles (un raccourci supprimé par l’utilisateur n’est pas recréé).</li>
        </ul>
        <div className={styles.downloadDiffs}>
          <strong>
            <PlatformWarningIcon />
            Attention aux installations utilisateur
          </strong>
          <p>
            Une installation utilisateur se met à jour dans la session de l’utilisateur concerné. Exécuté en tant que
            SYSTEM ou sous un autre compte, {userMsiFileName} ne voit pas son installation. {machineMsiFileName}, lui,
            remplace les installations utilisateur de l’ordinateur par une installation machine (leurs données sont
            conservées).
          </p>
        </div>
        <ul className={styles.ul}>
          <li>Installation machine : à exécuter avec des droits administrateur ou en tant que SYSTEM.</li>
          <li>Installation utilisateur : à exécuter dans la session de l’utilisateur (voir l’avertissement ci-dessus).</li>
          <li>
            Avec <code>AUTO_UPDATE=1</code>, l’application propose déjà elle-même les mises à jour à l’utilisateur.
          </li>
        </ul>
      </details>

      <details className={styles.scenario}>
        <summary><h3>Script de déploiement par GPO</h3></summary>
        <p>
          Le déploiement de logiciel intégré aux GPO (« Installation de logiciel ») ne permet pas de passer des propriétés
          au MSI. Utilisez plutôt un script de démarrage d’ordinateur, qui applique le premier scénario (installation
          machine) avec vos propriétés, uniquement si la version installée est plus ancienne que celle du fichier MSI :
        </p>
        <ol className={styles.ul}>
          <li>
            Déposez <code>{machineMsiFileName}</code> sur un partage lisible par les comptes ordinateurs (groupe
            « Ordinateurs du domaine »).
          </li>
          <li>Adaptez les constantes en haut du script ci-dessous et enregistrez-le en UTF-8 avec BOM.</li>
          <li>
            Dans la console de gestion des stratégies de groupe : Configuration ordinateur &gt; Stratégies &gt; Paramètres
            Windows &gt; Scripts (démarrage/arrêt) &gt; Démarrage &gt; onglet « Scripts PowerShell », ajoutez le script.
            Si la stratégie d’exécution PowerShell de vos postes bloque le script, ajoutez-le plutôt dans l’onglet «
            Scripts » avec le nom <code>powershell.exe</code> et les paramètres{" "}
            <code>-NoProfile -ExecutionPolicy Bypass -File \\srv\partage$\UpSignOn\upsignon-install.ps1</code>.
          </li>
          <li>
            Le script s’exécute en tant que SYSTEM à chaque démarrage. Son journal d’installation est dans{" "}
            <code>C:\Windows\Temp\UpSignOn-msi-install.log</code>.
          </li>
        </ol>
        <CodeBlock name="upsignon-install.ps1">{gpoInstallScriptFR}</CodeBlock>
      </details>

      <h2>
        <LinkToAnchor id={anchors.locations}>Emplacements de l’installation et des données</LinkToAnchor>
      </h2>
      <ul className={styles.ul}>
        <li>
          Installation machine, pour tous les utilisateurs de l’ordinateur :
          <br />
          <Path>{machineInstallDir}</Path>
        </li>
        <li>
          Installation utilisateur, pour l’utilisateur uniquement :
          <br />
          <Path>{userInstallDir}</Path>
          <br />
          Ce dossier est local : avec un profil itinérant, le programme ne suit pas l’utilisateur d’un poste à l’autre.
        </li>
        <li>
          Données de l’application, propres à chaque utilisateur, quel que soit le mode d’installation :
          <br />
          <Path>{msiDataDir}</Path>
          <br />
          Elles sont conservées lors des mises à jour et, par défaut, lors de la désinstallation.
        </li>
        <li>
          Valeurs utilisées pour l’installation existante, enregistrées par le MSI : <code>HKLM\{settingsKey}</code> (installation machine) ou{" "}
          <code>HKCU\{settingsKey}</code> (installation utilisateur).
        </li>
        <li>
          Journaux : <code>%TEMP%\UpSignOn-msi-actions.log</code> pour les actions du MSI (<code>C:\Windows\Temp</code>{" "}
          ou <code>C:\Windows\SystemTemp</code> pour une installation lancée en tant que SYSTEM),{" "}
          <code>%TEMP%\UpSignOn by Septeo (msi)-updater.log</code> pour les mises à jour automatiques. <code>%TEMP%</code>{" "}
          est le dossier temporaire de l’utilisateur (<code>$env:TEMP</code> dans PowerShell).
        </li>
      </ul>

      <h2>
        <LinkToAnchor id={anchors.signature}>Signature</LinkToAnchor>
      </h2>
      <p>
        Le MSI est signé avec un{" "}
        <strong>certificat de signature de code de niveau EV qui ne déclenche pas d’alerte de sécurité Windows</strong>.
        Donc si vous avez une alerte de sécurité Windows, refusez immédiatement l’installation ! Le certificat est au
        nom de “RG SYSTEM SAS” et est signé par “DigiCert”.
      </p>
    </section>
  );
}

function ENWindowsScriptDeployment() {
  return (
    <section className={styles.content}>
      <div className={styles.backArrow}>
        <span>&lt; </span>
        <Link href={localizedLink("en", "/downloads/windows")}>Windows downloads</Link>
      </div>
      <h1>For a scripted deployment</h1>

      <h2>
        <LinkToAnchor id={anchors.msiOptions}>MSI options</LinkToAnchor>
      </h2>
      <p>
        <em>(from version {firstNewMsiVersion} of the application)</em>
      </p>
      <p>From version {firstScopedMsiVersion} on, two MSIs are published, each with a fixed installation mode:</p>
      <ul className={styles.ul}>
        <li>
          <code>{machineMsiFileName}</code>: per-machine installation, for all the users of the computer (administrator
          rights needed). This is the recommended MSI for a managed fleet.
        </li>
        <li>
          <code>{userMsiFileName}</code>: per-user installation, in the profile of the user who runs it (no
          administrator rights needed).
        </li>
      </ul>
      <p>
        The MSI is installed with <code>msiexec /i {machineMsiFileName}</code> (or {userMsiFileName}), followed by the
        standard Windows Installer options (<code>/qn</code>: no UI, <code>/norestart</code>: no restart,{" "}
        <code>/l*v &lt;file&gt;</code>: verbose log) and by the properties below, as <code>PROPERTY=value</code>. Every
        property is optional: without any property, the MSI reuses the configuration of the existing installation.
      </p>

      <h3>Standard Windows Installer properties</h3>
      <ul className={styles.ul}>
        <li className={styles.option}>
          <code>ALLUSERS</code>: useless with {machineMsiFileName} and {userMsiFileName}, whose mode is fixed. Only
          applies to <code>UpSignOn-latest-installer.msi</code>, the MSI with a choice of installation mode, still
          published for the existing scripts but deprecated: it chooses between an installation for all the users of
          the computer and an installation in the profile of the user.
          <ul>
            <li>
              Possible values: <code>1</code>: per-machine installation (administrator rights needed);{" "}
              <code>2</code> with <code>MSIINSTALLPERUSER=1</code>: per-user installation, even from an administrator
              account.
            </li>
            <li>Default value: absent. The MSI then chooses by itself, as shown in the table below.</li>
            <li>
              Comments: <code>ALLUSERS=2 MSIINSTALLPERUSER=1</code> installs the application in the profile of the user
              who runs the installation (see the <AnchorRef id={anchors.deploymentExamples}>scenarios</AnchorRef>). A
              per-machine installation removes the per-user installations of every profile of the computer, without
              touching their data.
            </li>
          </ul>
          <div className={styles.downloadDiffs}>
            <strong>Installation scope obtained, depending on the properties and on the state of the computer</strong>
            <div className={styles.tableContainer}>
              <table className={styles.leftTable}>
                <thead>
                  <tr>
                    <th>Properties</th>
                    <th>Situation</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th rowSpan={3}>none</th>
                    <td>A per-machine installation already exists</td>
                    <td>The per-machine installation is updated (administrator rights needed)</td>
                  </tr>
                  <tr>
                    <td>
                      No per-machine installation, administrator account without per-user installation
                    </td>
                    <td>Per-machine installation</td>
                  </tr>
                  <tr>
                    <td>
                      No per-machine installation, other cases (non-administrator account, or existing per-user
                      installation)
                    </td>
                    <td>Per-user installation (updated if it exists)</td>
                  </tr>
                  <tr>
                    <th>
                      <code>ALLUSERS=1</code>
                    </th>
                    <td>In every case</td>
                    <td>Per-machine installation (administrator rights needed)</td>
                  </tr>
                  <tr>
                    <th rowSpan={2}>
                      <code>ALLUSERS=2 MSIINSTALLPERUSER=1</code>
                    </th>
                    <td>No per-machine installation</td>
                    <td>Per-user installation, even from an administrator account</td>
                  </tr>
                  <tr>
                    <td>A per-machine installation already exists</td>
                    <td>
                      Administrator account: the per-machine installation is updated. Other account: installation
                      refused (exit code 1603).
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </li>
        <li className={styles.option}>
          <code>INSTALLDIR</code> (optional): installation folder.
          <ul>
            <li>
              Possible values: a path, for instance <code>INSTALLDIR="D:\Applications\UpSignOn"</code>.
            </li>
            <li>
              Default value: folder of the existing installation, otherwise see the{" "}
              <AnchorRef id={anchors.locations}>locations</AnchorRef>.
            </li>
            <li>Comments: an update keeps the folder of the existing installation.</li>
          </ul>
        </li>
      </ul>

      <h3>UpSignOn-specific properties</h3>
      <ul className={styles.ul}>
        <li className={styles.option}>
          <code>PROCONFIGURL</code> (optional): configuration URL of your bank, pre-filled when the user creates their
          PRO vault.
          <ul>
            <li>
              Possible values: a URL, for instance <code>PROCONFIGURL="https://xxx.xx/xx"</code>.
            </li>
            <li>Default value: value used for the existing installation, none otherwise.</li>
            <li>
              Comments: two pre-configuration methods exist: this command parameter, or the{" "}
              <code>v6-gpo-configuration.json</code> file (see{" "}
              <AnchorRef to={localizedLink("en", "/downloads/windows/deprecated")} id={anchors.gpoPreconfig}>pre-configuration by GPO</AnchorRef>). When both are present, the file takes precedence. For a scripted
              deployment, we recommend the <code>PROCONFIGURL</code> parameter, which is simpler to implement.
            </li>
          </ul>
        </li>
        <li className={styles.option}>
          <code>AUTO_UPDATE</code> (optional): built-in automatic updates.
          <ul>
            <li>
              Possible values: <code>1</code>: the application offers new versions to the user; for a per-machine
              installation, a Windows service (manual start) installs them without UAC prompt. <code>0</code>: no
              automatic check, no update service.
            </li>
            <li>Default value: value used for the existing installation, 1 otherwise.</li>
            <li>
              Comments: <code>0</code> when updates come from your deployments (GPO).
            </li>
          </ul>
        </li>
        <li className={styles.option}>
          <code>CREATE_STARTMENU_SHORTCUT</code> (optional): Start menu shortcut.
          <ul>
            <li>
              Possible values: <code>1</code>: created. <code>0</code>: not created.
            </li>
            <li>Default value: value used for the existing installation, 1 otherwise.</li>
            <li>
              Comments: a shortcut deleted by the user is not created again by the following updates, unless the
              property is explicitly set to <code>1</code>.
            </li>
          </ul>
        </li>
        <li className={styles.option}>
          <code>CREATE_DESKTOP_SHORTCUT</code> (optional): desktop shortcut.
          <ul>
            <li>
              Possible values: <code>1</code>: created. <code>0</code>: not created.
            </li>
            <li>Default value: value used for the existing installation, 1 otherwise.</li>
            <li>
              Comments: same rule as for the Start menu. The shortcut of a per-machine installation is put on the public
              desktop.
            </li>
          </ul>
        </li>
        <li className={styles.option}>
          <code>RUNAPPLICATION</code> (optional): launch of the application at the end of the installation.
          <ul>
            <li>
              Possible values: <code>1</code>: launched. <code>0</code>: not launched.
            </li>
            <li>Default value: checked in the wizard, 0 when silent.</li>
          </ul>
        </li>
      </ul>

      <h2>
        <LinkToAnchor id={anchors.deploymentExamples}>Deployment scenarios and scripts</LinkToAnchor>
      </h2>
      <p>
        The commands below can be used as is in a script (“cmd” variant for the command prompt and .bat files,
        “PowerShell” variant for PowerShell). Add the optional properties you need (<code>AUTO_UPDATE=0</code>,{" "}
        <code>CREATE_DESKTOP_SHORTCUT=0</code>...).
      </p>
      <p>
        The installation log is written to <code>%TEMP%\UpSignOn-install.log</code> (
        <code>C:\Windows\Temp\UpSignOn-install.log</code> for the per-machine installation). The <code>%TEMP%</code>{" "}
        variable is only expanded by the command prompt; in PowerShell it is <code>$env:TEMP</code>, used in the
        PowerShell commands below. <code>| Out-Null</code> makes PowerShell wait for the end of the installation, since
        it otherwise returns immediately, and fills <code>$LASTEXITCODE</code>.
      </p>

      <details className={styles.scenario}>
        <summary><h3>Force the per-machine installation</h3></summary>
        <p>
          A single installation, for all the users of the computer. This is the recommended scenario for a managed fleet.
          To run with administrator rights or as SYSTEM (computer startup script):
        </p>
        <ScenarioCommands commands={scenarioMachineCommand} />
        <ul className={styles.ul}>
          <li>
            {machineMsiFileName} always makes a per-machine installation, whatever the account running the command.
          </li>
          <li>An existing per-machine installation is updated.</li>
          <li>
            The existing per-user installations are removed from every profile; their data, pins and configuration are
            kept.
          </li>
        </ul>
      </details>

      <details className={styles.scenario}>
        <summary><h3>Install the application in the profile of each user</h3></summary>
        <p>
          One per-user installation per user. To run in the session of each user (for instance as a logon script),
          whether the account is an administrator or not:
        </p>
        <ScenarioCommands commands={scenarioUserCommand} />
        <ul className={styles.ul}>
          <li>
            {userMsiFileName} always makes a per-user installation, even when the account is an administrator. Do not
            run it as SYSTEM: the application would be installed in the profile of the SYSTEM account.
          </li>
          <li>
            If a per-machine installation already exists on the computer, the per-user installation is refused (exit
            code 1603): update the per-machine installation with {machineMsiFileName}.
          </li>
        </ul>
      </details>

      <details className={styles.scenario}>
        <summary><h3>Update the existing installation, keeping its configuration</h3></summary>
        <p>
          Run the command of the scenario matching the mode of the existing installation ({machineMsiFileName} for a
          per-machine installation, {userMsiFileName} for a per-user installation), without any property. The MSI
          updates the existing installation and keeps:
        </p>
        <ul className={styles.ul}>
          <li>its folder;</li>
          <li>
            the values of <code>PROCONFIGURL</code> and <code>AUTO_UPDATE</code> used for the existing installation;
          </li>
          <li>the shortcuts and the pins (a shortcut deleted by the user is not created again).</li>
        </ul>
        <div className={styles.downloadDiffs}>
          <strong>
            <PlatformWarningIcon />
            Beware of per-user installations
          </strong>
          <p>
            A per-user installation is updated in the session of the user concerned. Run as SYSTEM or under another
            account, {userMsiFileName} does not see it. {machineMsiFileName}, on the other hand, replaces the per-user
            installations of the computer with a per-machine installation (their data is kept).
          </p>
        </div>
        <ul className={styles.ul}>
          <li>Per-machine installation: to run with administrator rights or as SYSTEM.</li>
          <li>Per-user installation: to run in the user’s session (see the warning above).</li>
          <li>
            With <code>AUTO_UPDATE=1</code>, the application already offers the updates to the user by itself.
          </li>
        </ul>
      </details>

      <details className={styles.scenario}>
        <summary><h3>GPO deployment script</h3></summary>
        <p>
          The software deployment built into GPOs (“Software installation”) cannot pass properties to the MSI. Use a
          computer startup script instead, which applies the first scenario (per-machine installation) with your
          properties, only when the installed version is older than the one of the MSI file:
        </p>
        <ol className={styles.ul}>
          <li>
            Put <code>{machineMsiFileName}</code> on a share readable by the computer accounts (“Domain
            Computers” group).
          </li>
          <li>Adapt the constants at the top of the script below and save it as UTF-8 with BOM.</li>
          <li>
            In the Group Policy Management console: Computer Configuration &gt; Policies &gt; Windows Settings &gt;
            Scripts (Startup/Shutdown) &gt; Startup &gt; “PowerShell Scripts” tab, add the script. If the PowerShell
            execution policy of your computers blocks the script, add it in the “Scripts” tab instead, with the name{" "}
            <code>powershell.exe</code> and the parameters{" "}
            <code>-NoProfile -ExecutionPolicy Bypass -File \\srv\share$\UpSignOn\upsignon-install.ps1</code>.
          </li>
          <li>
            The script runs as SYSTEM at each startup. Its installation log is in{" "}
            <code>C:\Windows\Temp\UpSignOn-msi-install.log</code>.
          </li>
        </ol>
        <CodeBlock name="upsignon-install.ps1">{gpoInstallScriptEN}</CodeBlock>
      </details>

      <h2>
        <LinkToAnchor id={anchors.locations}>Installation and data locations</LinkToAnchor>
      </h2>
      <ul className={styles.ul}>
        <li>
          Per-machine installation, for all the users of the computer:
          <br />
          <Path>{machineInstallDir}</Path>
        </li>
        <li>
          Per-user installation, for the user only:
          <br />
          <Path>{userInstallDir}</Path>
          <br />
          This folder is local: with a roaming profile, the program does not follow the user from one computer to
          another.
        </li>
        <li>
          Data of the application, specific to each user, whatever the installation scope:
          <br />
          <Path>{msiDataDir}</Path>
          <br />
          It is kept during updates and, by default, during uninstallation.
        </li>
        <li>
          Values used for the existing installation, stored by the MSI: <code>HKLM\{settingsKey}</code> (per-machine installation) or{" "}
          <code>HKCU\{settingsKey}</code> (per-user installation).
        </li>
        <li>
          Logs: <code>%TEMP%\UpSignOn-msi-actions.log</code> for the MSI actions (<code>C:\Windows\Temp</code> or{" "}
          <code>C:\Windows\SystemTemp</code> for an installation run as SYSTEM),{" "}
          <code>%TEMP%\UpSignOn by Septeo (msi)-updater.log</code> for the automatic updates. <code>%TEMP%</code> is the
          temporary folder of the user (<code>$env:TEMP</code> in PowerShell).
        </li>
      </ul>

      <h2>
        <LinkToAnchor id={anchors.signature}>Signature</LinkToAnchor>
      </h2>
      <p>
        The MSI is signed with an{" "}
        <strong>EV-level code signing certificate that does not trigger Windows security alerts</strong>. So if you get
        a Windows security alert, refuse the installation immediately! The certificate is in the name of “RG SYSTEM SAS” and is
        signed by “DigiCert”.
      </p>
    </section>
  );
}
