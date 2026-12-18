import styles from "./page.module.css";
import Link from "next/link";
import { Fragment } from "react";
import { CodeBlock } from "../../components/codeBlock/codeBlock";
import { allMsiVersions, allMsixBundleVersions } from "../../resources/release-notes/app/versionList";


export const gpoConfigContent = `{"proConfigUrl":"https://pro.upsignon.eu/<bank-uuid>"}`;
export const preConfigDeployScript = `## RUN AS ADMIN !
$cUsersPath = "C:\\Users"
$usersPaths = (Get-ChildItem -Path $cUsersPath -Directory -ErrorAction SilentlyContinue).FullName
$bankUrl = "https://pro.upsignon.eu/<bank-uuid>";
Foreach($u in $usersPaths){
  if (Get-AppxPackage -Name 'dataSmine.UpSignOn' -AllUsers) {
      # Store package case
      New-Item "$u\\AppData\\Local\\Packages\\dataSmine.UpSignOn_fqgssej11bscy\\LocalState\\v6-gpo-configuration.json" -ItemType File -Value "{\`"proConfigUrl\`":\`"$bankUrl\`"}" -Force
  } else {
      # MSI package case
      New-Item "$u\\AppData\\Local\\UpSignOn\\v6-gpo-configuration.json" -ItemType File -Value "{\`"proConfigUrl\`":\`"$bankUrl\`"}" -Force
  }
}
`;
export const msiMigrationScript = `## RUN AS ADMIN !
$cUsersPath = "C:\\Users"
$usersPaths = (Get-ChildItem -Path $cUsersPath -Directory -ErrorAction SilentlyContinue).FullName

Foreach($u in $usersPaths){
    $msiFolderPath = "$u\\AppData\\Local\\UpSignOn"
    $storeFolderPath = "$u\\AppData\\Local\\Packages\\dataSmine.UpSignOn_fqgssej11bscy\\LocalState"
    if (-Not (Test-Path $msiFolderPath) -And (Test-Path $storeFolderPath)) {
        New-Item -ItemType Directory -Force -Path $msiFolderPath
        Copy-Item -Path "$storeFolderPath\\*" -Destination "$msiFolderPath" -Recurse
    }
}
Get-AppxPackage -Name 'dataSmine.UpSignOn' -AllUsers | Remove-AppxPackage -AllUsers
`;
export const updateScriptFR = `# Enregistrer en utilisant l'encodage UTF-8-with-BOM
#############################################
# CONSTANTES A ADAPTER SELON VOTRE CONTEXTE #
#############################################
# Chemin vers le dossier de mise-à-jour
$updateFolderPath = "C:\\path\\to\\upsignon-update\\folder"
if (-not (Test-Path $updateFolderPath)) {
    Write-Error "Le dossier de mise à jour n'existe pas : $updateFolderPath"
    exit 1
}

# Choix du mode d'installation parmi "SILENT_MSI", "SILENT_USER_MSI", "STORE"
$packageType = "SILENT_MSI"


#################
# UPDATE SCRIPT #
# This script downloads the last package of the app only if a new version is available.
#########################

# Latest available version URLs per package type
$latestMSIVersionUrl = "https://app.upsignon.eu/downloads/latest_windows_msi.txt"
$latestStoreVersionUrl = "https://app.upsignon.eu/downloads/latest_windows_store.txt"

# Latest available package download URLs
$silentMsiDownloadUrl = "https://app.upsignon.eu/downloads/UpSignOn-latest-silent-installer.msi"
$silentUserMsiDownloadUrl = "https://app.upsignon.eu/downloads/UpSignOn-latest-silent-user-installer.msi"
$storeDownloadUrl = "https://app.upsignon.eu/downloads/UpSignOn_latest.zip"

$packageLatestVersionUrl = $latestMSIVersionUrl
$packageDownloadUrl = $silentMsiDownloadUrl
$localPackagePath = "$updateFolderPath\\upsignon.msi"
if($packageType -eq "SILENT_USER_MSI") {
    $packageDownloadUrl = $silentUserMsiDownloadUrl
} elseif($packageType -eq "STORE") {
    $packageLatestVersionUrl = $latestStoreVersionUrl
    $packageDownloadUrl = $storeDownloadUrl
    $localPackagePath = "$updateFolderPath\\upsignon.zip"
}

$currentVersionFilePath = "$updateFolderPath\\currentVersion.txt"
$latestVersionFilePath = "$updateFolderPath\\latestVersion.txt"



# Download the latest version file
try {
    Invoke-WebRequest -Uri $packageLatestVersionUrl -OutFile $latestVersionFilePath -ErrorAction Stop
} catch {
    Write-Error "Erreur lors du téléchargement du fichier de dernière version: $_"
    exit 2
}

# Read versions
if (Test-Path $currentVersionFilePath) {
    $currentVersion = Get-Content -Path $currentVersionFilePath -ErrorAction SilentlyContinue
} else {
    $currentVersion = ""
}
$latestVersion = Get-Content -Path $latestVersionFilePath -ErrorAction SilentlyContinue

# Compare versions
if ($currentVersion -ne $latestVersion) {
    Write-Output "Une nouvelle version est disponible : $latestVersion. Mise-à-jour en cours..."

    # Remove previous package if present
    if (Test-Path $localPackagePath) {
        try {
            Remove-Item $localPackagePath -ErrorAction Stop
        } catch {
            Write-Warning "Suppression du package précédent impossible : $_"
        }
    }

    # Download the new package
    try {
        Invoke-WebRequest -Uri $packageDownloadUrl -OutFile $localPackagePath -ErrorAction Stop
    } catch {
        Write-Error "Erreur de téléchargement du package : $_"
        Remove-Item $latestVersionFilePath -ErrorAction SilentlyContinue
        exit 4
    }

    # Update current version file
    Set-Content -Path $currentVersionFilePath -Value $latestVersion

    # Remove the latest version file
    Remove-Item $latestVersionFilePath -ErrorAction SilentlyContinue

    Write-Output "Le package est désormais à la version $latestVersion. ($localPackagePath)"
} else {
    Write-Output "Le package est déjà à la version $currentVersion."
    # Remove the latest version file
    Remove-Item $latestVersionFilePath -ErrorAction SilentlyContinue
}
`;
export const updateScriptEN = `# Save with UTF-8-with-BOM encoding
######################################
# CONSTANTS TO ADAPT TO YOUR CONTEXT #
######################################
# Path of the update folder
$updateFolderPath = "C:\\path\\to\\upsignon-update\\folder"
if (-not (Test-Path $updateFolderPath)) {
    Write-Error "The update folder does not exist: $updateFolderPath"
    exit 1
}

# Choice of the installation mode amongst "SILENT_MSI", "SILENT_USER_MSI", "STORE"
$packageType = "SILENT_MSI"


#################
# UPDATE SCRIPT #
# This script downloads the last package of the app only if a new version is available.
#########################

# Latest available version URLs per package type
$latestMSIVersionUrl = "https://app.upsignon.eu/downloads/latest_windows_msi.txt"
$latestStoreVersionUrl = "https://app.upsignon.eu/downloads/latest_windows_store.txt"

# Latest available package download URLs
$silentMsiDownloadUrl = "https://app.upsignon.eu/downloads/UpSignOn-latest-silent-installer.msi"
$silentUserMsiDownloadUrl = "https://app.upsignon.eu/downloads/UpSignOn-latest-silent-user-installer.msi"
$storeDownloadUrl = "https://app.upsignon.eu/downloads/UpSignOn_latest.zip"

$packageLatestVersionUrl = $latestMSIVersionUrl
$packageDownloadUrl = $silentMsiDownloadUrl
$localPackagePath = "$updateFolderPath\\upsignon.msi"
if($packageType -eq "SILENT_USER_MSI") {
    $packageDownloadUrl = $silentUserMsiDownloadUrl
} elseif($packageType -eq "STORE") {
    $packageLatestVersionUrl = $latestStoreVersionUrl
    $packageDownloadUrl = $storeDownloadUrl
    $localPackagePath = "$updateFolderPath\\upsignon.zip"
}

$currentVersionFilePath = "$updateFolderPath\\currentVersion.txt"
$latestVersionFilePath = "$updateFolderPath\\latestVersion.txt"



# Download the latest version file
try {
    Invoke-WebRequest -Uri $packageLatestVersionUrl -OutFile $latestVersionFilePath -ErrorAction Stop
} catch {
    Write-Error "Error while downloading the latest version file: $_"
    exit 2
}

# Read versions
if (Test-Path $currentVersionFilePath) {
    $currentVersion = Get-Content -Path $currentVersionFilePath -ErrorAction SilentlyContinue
} else {
    $currentVersion = ""
}
$latestVersion = Get-Content -Path $latestVersionFilePath -ErrorAction SilentlyContinue

# Compare versions
if ($currentVersion -ne $latestVersion) {
    Write-Output "A new version is available: $latestVersion. Updating..."

    # Remove previous package if present
    if (Test-Path $localPackagePath) {
        try {
            Remove-Item $localPackagePath -ErrorAction Stop
        } catch {
            Write-Warning "Could not remove previous package: $_"
        }
    }

    # Download the new package
    try {
        Invoke-WebRequest -Uri $packageDownloadUrl -OutFile $localPackagePath -ErrorAction Stop
    } catch {
        Write-Error "Error while downloading the package: $_"
        Remove-Item $latestVersionFilePath -ErrorAction SilentlyContinue
        exit 4
    }

    # Update current version file
    Set-Content -Path $currentVersionFilePath -Value $latestVersion

    # Remove the latest version file
    Remove-Item $latestVersionFilePath -ErrorAction SilentlyContinue

    Write-Output "The package is now at version $latestVersion. ($localPackagePath)"
} else {
    Write-Output "The package is already at version $currentVersion."
    # Remove the latest version file
    Remove-Item $latestVersionFilePath -ErrorAction SilentlyContinue
}
`;
export const msiMigrationScript2 = `Start-Process \\\\srv\\partages$\\xxx\\UpSignOn-7.3.0-silent-installer.msi -ArgumentList "/quiet"`;

// First version of the new MSI packages (WiX). Up to 7.20.2, the MSIs were built with Advanced Installer.
export const firstNewMsiVersion = "7.21.0";

// First version published as two MSIs with a fixed installation scope (user-installer / machine-installer). Before it,
// UpSignOn-latest-installer.msi let the user choose the scope; it is still published (for the existing installations
// and deployment scripts), but no longer offered.
export const firstScopedMsiVersion = "7.21.1";

export const userMsiFileName = "UpSignOn-latest-user-installer.msi";
export const machineMsiFileName = "UpSignOn-latest-machine-installer.msi";
export const userMsiDownloadUrl = `https://app.upsignon.eu/downloads/${userMsiFileName}`;
export const machineMsiDownloadUrl = `https://app.upsignon.eu/downloads/${machineMsiFileName}`;

// Numeric comparison of "x.y.z" versions.
export function isVersionBefore(version: string, reference: string): boolean {
  const a = version.split(".").map(Number);
  const b = reference.split(".").map(Number);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) < (b[i] ?? 0);
  }
  return false;
}

// Versions published as user-installer / machine-installer MSIs, most recent first.
export const scopedMsiVersions = allMsiVersions.filter((v) => !isVersionBefore(v, firstScopedMsiVersion));

// Installation commands of the scripted deployment scenarios (same commands on the FR and EN pages).
// Two variants: cmd expands %TEMP%; PowerShell does not (it needs $env:TEMP) and returns before
// msiexec ends unless its output is piped, which also fills $LASTEXITCODE.
const logCmd = String.raw`/l*v "%TEMP%\UpSignOn-install.log"`;
const logPs = String.raw`/l*v "$env:TEMP\UpSignOn-install.log" | Out-Null`;
const logMachine = String.raw`/l*v "C:\Windows\Temp\UpSignOn-install.log"`;
export const scenarioMachineCommand = {
  cmd: `msiexec /i ${machineMsiFileName} /qn ${logMachine}`,
  powershell: `msiexec /i ${machineMsiFileName} /qn ${logMachine} | Out-Null`,
};
export const scenarioUserCommand = {
  cmd: `msiexec /i ${userMsiFileName} /qn ${logCmd}`,
  powershell: `msiexec /i ${userMsiFileName} /qn ${logPs}`,
};

export function ScenarioCommands({ commands }: { commands: { cmd: string; powershell: string } }) {
  return (
    <>
      <CodeBlock name="cmd">{commands.cmd}</CodeBlock>
      <CodeBlock name="PowerShell">{commands.powershell}</CodeBlock>
    </>
  );
}

export const gpoInstallScriptFR = String.raw`# Script de démarrage d'ordinateur (GPO) : s'exécute en tant que SYSTEM, avant l'ouverture de session.
# Enregistrer en utilisant l'encodage UTF-8-with-BOM
#############################################
# CONSTANTES A ADAPTER SELON VOTRE CONTEXTE #
#############################################
# UpSignOn-latest-machine-installer.msi, sur un partage lisible par les comptes ordinateurs ("Ordinateurs du domaine")
$msiPath = "\\srv\partage$\UpSignOn\UpSignOn-latest-machine-installer.msi"

# URL de configuration de votre banque (laisser vide pour ne pas la pré-configurer)
# $proConfigUrl = "https://pro.upsignon.eu/<bank-uuid>"

# "1" : mises à jour automatiques intégrées (proposées à l'utilisateur, sans invite UAC)
# "0" : les mises à jour sont uniquement apportées par vos déploiements
$autoUpdate = "1"

# Raccourcis : "1" pour les créer, "0" sinon
$startMenuShortcut = "1"
$desktopShortcut = "1"

# Journal de l'installation
$logPath = "$env:SystemRoot\Temp\UpSignOn-msi-install.log"


##################
# INSTALL SCRIPT #
##################
$productName = "UpSignOn by Septeo (msi)"

function Get-MsiProductVersion([string]$path) {
    $installer = New-Object -ComObject WindowsInstaller.Installer
    $database = $installer.GetType().InvokeMember("OpenDatabase", "InvokeMethod", $null, $installer, @($path, 0))
    $query = "SELECT Value FROM Property WHERE Property = 'ProductVersion'"
    $view = $database.GetType().InvokeMember("OpenView", "InvokeMethod", $null, $database, @($query))
    $view.GetType().InvokeMember("Execute", "InvokeMethod", $null, $view, $null) | Out-Null
    $record = $view.GetType().InvokeMember("Fetch", "InvokeMethod", $null, $view, $null)
    $version = $record.GetType().InvokeMember("StringData", "GetProperty", $null, $record, 1)
    $view.GetType().InvokeMember("Close", "InvokeMethod", $null, $view, $null) | Out-Null
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($database) | Out-Null
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($installer) | Out-Null
    return [version]$version
}

function Get-InstalledMachineVersion {
    $uninstallKeys = @(
        "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*",
        "HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*"
    )
    $versions = Get-ItemProperty -Path $uninstallKeys -ErrorAction SilentlyContinue |
        Where-Object { $_.DisplayName -eq $productName -and $_.DisplayVersion } |
        ForEach-Object { [version]$_.DisplayVersion }
    return ($versions | Sort-Object -Descending | Select-Object -First 1)
}

if (-not (Test-Path $msiPath)) {
    Write-Error "MSI introuvable : $msiPath"
    exit 1
}

$msiVersion = Get-MsiProductVersion $msiPath
$installedVersion = Get-InstalledMachineVersion
# Version installée égale ou plus récente (par exemple mise à jour automatique intégrée) : rien à faire
if ($installedVersion -and $installedVersion -ge $msiVersion) {
    Write-Output "UpSignOn $installedVersion est déjà installé (MSI : $msiVersion)."
    exit 0
}

$arguments = '/i "{0}" /qn /norestart AUTO_UPDATE={1} CREATE_STARTMENU_SHORTCUT={2} CREATE_DESKTOP_SHORTCUT={3} /l*v "{4}"' -f $msiPath, $autoUpdate, $startMenuShortcut, $desktopShortcut, $logPath
if ($proConfigUrl) {
    $arguments += ' PROCONFIGURL="{0}"' -f $proConfigUrl
}

Write-Output "Installation d'UpSignOn $msiVersion (version installée : $installedVersion)..."
$process = Start-Process -FilePath "msiexec.exe" -ArgumentList $arguments -Wait -PassThru
switch ($process.ExitCode) {
    0 { Write-Output "UpSignOn $msiVersion est installé." }
    3010 { Write-Output "UpSignOn $msiVersion est installé (redémarrage demandé par Windows Installer)." }
    1618 { Write-Warning "Une autre installation est en cours : nouvelle tentative au prochain démarrage." }
    default { Write-Error "Échec de l'installation (code $($process.ExitCode)), voir $logPath" }
}
exit $process.ExitCode
`;

export const gpoInstallScriptEN = String.raw`# Computer startup script (GPO): runs as SYSTEM, before any user logs on.
# Save with UTF-8-with-BOM encoding
######################################
# CONSTANTS TO ADAPT TO YOUR CONTEXT #
######################################
# UpSignOn-latest-machine-installer.msi, on a share readable by the computer accounts ("Domain Computers")
$msiPath = "\\srv\share$\UpSignOn\UpSignOn-latest-machine-installer.msi"

# Configuration URL of your bank (leave empty not to pre-configure it)
# $proConfigUrl = "https://pro.upsignon.eu/<bank-uuid>"

# "1": built-in automatic updates (offered to the user, without UAC prompt)
# "0": updates only come from your deployments
$autoUpdate = "1"

# Shortcuts: "1" to create them, "0" otherwise
$startMenuShortcut = "1"
$desktopShortcut = "1"

# Installation log
$logPath = "$env:SystemRoot\Temp\UpSignOn-msi-install.log"


##################
# INSTALL SCRIPT #
##################
$productName = "UpSignOn by Septeo (msi)"

function Get-MsiProductVersion([string]$path) {
    $installer = New-Object -ComObject WindowsInstaller.Installer
    $database = $installer.GetType().InvokeMember("OpenDatabase", "InvokeMethod", $null, $installer, @($path, 0))
    $query = "SELECT Value FROM Property WHERE Property = 'ProductVersion'"
    $view = $database.GetType().InvokeMember("OpenView", "InvokeMethod", $null, $database, @($query))
    $view.GetType().InvokeMember("Execute", "InvokeMethod", $null, $view, $null) | Out-Null
    $record = $view.GetType().InvokeMember("Fetch", "InvokeMethod", $null, $view, $null)
    $version = $record.GetType().InvokeMember("StringData", "GetProperty", $null, $record, 1)
    $view.GetType().InvokeMember("Close", "InvokeMethod", $null, $view, $null) | Out-Null
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($database) | Out-Null
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($installer) | Out-Null
    return [version]$version
}

function Get-InstalledMachineVersion {
    $uninstallKeys = @(
        "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*",
        "HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*"
    )
    $versions = Get-ItemProperty -Path $uninstallKeys -ErrorAction SilentlyContinue |
        Where-Object { $_.DisplayName -eq $productName -and $_.DisplayVersion } |
        ForEach-Object { [version]$_.DisplayVersion }
    return ($versions | Sort-Object -Descending | Select-Object -First 1)
}

if (-not (Test-Path $msiPath)) {
    Write-Error "MSI not found: $msiPath"
    exit 1
}

$msiVersion = Get-MsiProductVersion $msiPath
$installedVersion = Get-InstalledMachineVersion
# Same or more recent version already installed (for instance by the built-in auto-update): nothing to do
if ($installedVersion -and $installedVersion -ge $msiVersion) {
    Write-Output "UpSignOn $installedVersion is already installed (MSI: $msiVersion)."
    exit 0
}

$arguments = '/i "{0}" /qn /norestart AUTO_UPDATE={1} CREATE_STARTMENU_SHORTCUT={2} CREATE_DESKTOP_SHORTCUT={3} /l*v "{4}"' -f $msiPath, $autoUpdate, $startMenuShortcut, $desktopShortcut, $logPath
if ($proConfigUrl) {
    $arguments += ' PROCONFIGURL="{0}"' -f $proConfigUrl
}

Write-Output "Installing UpSignOn $msiVersion (installed version: $installedVersion)..."
$process = Start-Process -FilePath "msiexec.exe" -ArgumentList $arguments -Wait -PassThru
switch ($process.ExitCode) {
    0 { Write-Output "UpSignOn $msiVersion is installed." }
    3010 { Write-Output "UpSignOn $msiVersion is installed (Windows Installer requested a restart)." }
    1618 { Write-Warning "Another installation is in progress: new attempt at the next startup." }
    default { Write-Error "Installation failed (code $($process.ExitCode)), see $logPath" }
}
exit $process.ExitCode
`;

// cmd and PowerShell variants. In PowerShell, the braces of the product code must be inside quotes (otherwise they
// are read as a script block), and the output is piped so that PowerShell waits for msiexec and fills $LASTEXITCODE.
export const uninstallCommandsFR = {
  cmd: String.raw`:: Désinstallation silencieuse, données locales conservées
msiexec /x {ProductCode} /qn

:: Désinstallation silencieuse avec suppression des données locales (IRRÉVERSIBLE)
msiexec /x {ProductCode} /qn REMOVE_USER_DATA=1`,
  powershell: String.raw`# Désinstallation silencieuse, données locales conservées
msiexec /x '{ProductCode}' /qn | Out-Null

# Désinstallation silencieuse avec suppression des données locales (IRRÉVERSIBLE)
msiexec /x '{ProductCode}' /qn REMOVE_USER_DATA=1 | Out-Null`,
};

export const uninstallCommandsEN = {
  cmd: String.raw`:: Silent uninstallation, local data kept
msiexec /x {ProductCode} /qn

:: Silent uninstallation deleting the local data (IRREVERSIBLE)
msiexec /x {ProductCode} /qn REMOVE_USER_DATA=1`,
  powershell: String.raw`# Silent uninstallation, local data kept
msiexec /x '{ProductCode}' /qn | Out-Null

# Silent uninstallation deleting the local data (IRREVERSIBLE)
msiexec /x '{ProductCode}' /qn REMOVE_USER_DATA=1 | Out-Null`,
};

export const uninstallScriptFR = String.raw`# Désinstallation d'UpSignOn
# - installation machine : exécuter en tant qu'administrateur (ou SYSTEM, par exemple en script de démarrage d'ordinateur)
# - installation utilisateur : exécuter dans la session de l'utilisateur (par exemple en script d'ouverture de session)
# Enregistrer en utilisant l'encodage UTF-8-with-BOM
#############################################
# CONSTANTES A ADAPTER SELON VOTRE CONTEXTE #
#############################################
# "1" : supprime aussi les données locales (IRRÉVERSIBLE, voir l'avertissement), "0" : les conserve
$removeUserData = "0"

# Journal de la désinstallation
$logPath = "$env:TEMP\UpSignOn-msi-uninstall.log"


####################
# UNINSTALL SCRIPT #
####################
$productName = "UpSignOn by Septeo (msi)"
$uninstallKeys = @(
    "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*",
    "HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*",
    "HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*"
)
$productCodes = Get-ItemProperty -Path $uninstallKeys -ErrorAction SilentlyContinue |
    Where-Object { $_.DisplayName -eq $productName -and $_.PSChildName -like "{*}" } |
    ForEach-Object { $_.PSChildName } |
    Sort-Object -Unique

if (-not $productCodes) {
    Write-Output "UpSignOn n'est pas installé."
    exit 0
}

$exitCode = 0
foreach ($productCode in $productCodes) {
    $arguments = '/x {0} /qn /norestart REMOVE_USER_DATA={1} /l*v+ "{2}"' -f $productCode, $removeUserData, $logPath
    $process = Start-Process -FilePath "msiexec.exe" -ArgumentList $arguments -Wait -PassThru
    if ($process.ExitCode -eq 0 -or $process.ExitCode -eq 3010) {
        Write-Output "UpSignOn ($productCode) est désinstallé."
    } else {
        Write-Error "Échec de la désinstallation de $productCode (code $($process.ExitCode)), voir $logPath"
        $exitCode = $process.ExitCode
    }
}
exit $exitCode
`;

export const uninstallScriptEN = String.raw`# Uninstallation of UpSignOn
# - per-machine installation: run as administrator (or SYSTEM, for instance as a computer startup script)
# - per-user installation: run in the user's session (for instance as a logon script)
# Save with UTF-8-with-BOM encoding
######################################
# CONSTANTS TO ADAPT TO YOUR CONTEXT #
######################################
# "1": also deletes the local data (IRREVERSIBLE, see the warning), "0": keeps it
$removeUserData = "0"

# Uninstallation log
$logPath = "$env:TEMP\UpSignOn-msi-uninstall.log"


####################
# UNINSTALL SCRIPT #
####################
$productName = "UpSignOn by Septeo (msi)"
$uninstallKeys = @(
    "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*",
    "HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*",
    "HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*"
)
$productCodes = Get-ItemProperty -Path $uninstallKeys -ErrorAction SilentlyContinue |
    Where-Object { $_.DisplayName -eq $productName -and $_.PSChildName -like "{*}" } |
    ForEach-Object { $_.PSChildName } |
    Sort-Object -Unique

if (-not $productCodes) {
    Write-Output "UpSignOn is not installed."
    exit 0
}

$exitCode = 0
foreach ($productCode in $productCodes) {
    $arguments = '/x {0} /qn /norestart REMOVE_USER_DATA={1} /l*v+ "{2}"' -f $productCode, $removeUserData, $logPath
    $process = Start-Process -FilePath "msiexec.exe" -ArgumentList $arguments -Wait -PassThru
    if ($process.ExitCode -eq 0 -or $process.ExitCode -eq 3010) {
        Write-Output "UpSignOn ($productCode) is uninstalled."
    } else {
        Write-Error "Uninstallation of $productCode failed (code $($process.ExitCode)), see $logPath"
        $exitCode = $process.ExitCode
    }
}
exit $exitCode
`;

export const productCodeScript = String.raw`Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*", "HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*" -ErrorAction SilentlyContinue |
    Where-Object { $_.DisplayName -eq "UpSignOn by Septeo (msi)" } |
    Select-Object DisplayName, DisplayVersion, PSChildName`;

export const machineInstallDir = String.raw`C:\Program Files\Septeo IT Solutions\UpSignOn by Septeo (msi)`;
export const userInstallDir = String.raw`C:\Users\xxx\AppData\Local\Programs\Septeo IT Solutions\UpSignOn by Septeo (msi)`;

// Install folders shown in the legacy MSI table, written with environment variables.
export const legacyMachineInstallDir = String.raw`%ProgramFiles%\Septeo IT Solutions\UpSignOn by Septeo (msi)`;
export const legacyUserInstallDir = String.raw`%LocalAppData%\Programs\Septeo IT Solutions\UpSignOn by Septeo (msi)`;
export const legacyRoamingDir = String.raw`%AppData%\Septeo IT Solutions\UpSignOn by Septeo (msi)`;
export const msiDataDir = String.raw`C:\Users\xxx\AppData\Local\UpSignOn`;
export const storeDataDir = String.raw`C:\Users\xxx\AppData\Local\Packages\dataSmine.UpSignOn_fqgssej11bscy\LocalState`;
export const settingsKey = String.raw`Software\Septeo IT Solutions\UpSignOn by Septeo (msi)`;

export const anchors = {
  downloads: "downloads",
  scriptDeployment: "scriptDeployment",
  msiOptions: "msiOptions",
  deploymentExamples: "gpoDeployment",
  locations: "locations",
  signature: "signature",
  uninstall: "uninstall",
  legacy: "legacy",
  legacyDownloads: "legacyDownloads",
  legacyScripts: "legacyScripts",
  gpoAutoUpdate: "gpoAutoUpdate",
  gpoPreconfig: "gpoPreconfig",
  storeToMsiMigration: "storeToMsiMigration",
};

// File path in monospace, which may only wrap after a backslash (so folder names are never cut in the middle).
export function Path({ children }: { children: string }) {
  const segments = children.split("\\");
  return (
    <code className={styles.path}>
      {segments.map((segment, i) => (
        <Fragment key={i}>
          {segment}
          {i < segments.length - 1 && (
            <>
              {"\\"}
              <wbr />
            </>
          )}
        </Fragment>
      ))}
    </code>
  );
}

// Cross-reference inside the text: a real link to a section of this page or, with `to`, of another page (unlike LinkToAnchor, which marks the target heading).
export function AnchorRef({ id, to, children }: { id?: string; to?: string; children: string }) {
  return <a href={`${to ?? ""}${id ? `#${id}` : ""}`}>{children}</a>;
}

// MSI variants of the legacy table, in the order of its columns. Still published for every version (they update the
// installations they made), but replaced by the user-installer / machine-installer MSIs from firstScopedMsiVersion on.
export const legacyMsiSuffixes = ["installer", "silent-installer", "silent-user-installer"];

// Every version of the user-installer or machine-installer MSI.
export function ScopedMsiVersionList({ suffix, summary }: { suffix: "user-installer" | "machine-installer"; summary: string }) {
  return (
    <details className={styles.versionList}>
      <summary>{summary}</summary>
      <ul>
        {scopedMsiVersions.map((v) => (
          <li key={v}>
            <Link download href={`https://app.upsignon.eu/downloads/windows-msi/UpSignOn-${v}-${suffix}.msi`}>
              {v}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function LegacyMsiLinks({ label }: { label: string }) {
  return (
    <tr>
      {legacyMsiSuffixes.map((suffix) => (
        <td key={suffix}>
          <Link
            href={`https://app.upsignon.eu/downloads/UpSignOn-latest-${suffix}.msi`}
            download
            className={styles.buttonLink}
          >
            {label}
          </Link>
        </td>
      ))}
    </tr>
  );
}

export function LegacyMsiVersionLists({ summary }: { summary: string }) {
  return (
    <tr>
      {legacyMsiSuffixes.map((suffix) => (
        <td key={suffix} className={styles.versionList}>
          <details>
            <summary>{summary}</summary>
            <ul>
              {allMsiVersions.map((v) => (
                <li key={v}>
                  <Link download href={`https://app.upsignon.eu/downloads/windows-msi/UpSignOn-${v}-${suffix}.msi`}>
                    {v}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </td>
      ))}
    </tr>
  );
}

export function MsixBundleVersionList({ summary }: { summary: string }) {
  return (
    <details>
      <summary>{summary}</summary>
      <ul>
        {allMsixBundleVersions.map((v) => (
          <li key={v}>
            <Link
              href={`https://app.upsignon.eu/downloads/windows-store/UpSignOn_${v.replaceAll(".", "_")}.zip`}
              download
            >
              {v}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
