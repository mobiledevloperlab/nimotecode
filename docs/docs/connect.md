---
title: "Nimote Connect: download, install and update"
description: "Choose the correct Nimote Connect package for macOS, Linux or Windows, verify it, install it and enable remote access."
---

# Nimote Connect: download and setup

Nimote Connect supplies a managed network route to the computer's SSH server. Install it on the computer when you want to select that paired computer through the managed route in NimoteCode's **Connect / Tailscale** list. If you already have a reachable SSH address, including your own Tailscale IP or MagicDNS name, you can use SSH directly without Connect.

Selecting a paired computer through managed Connect routing requires Pro on Android and iOS. The desktop package is free to install. Direct SSH and personal Tailscale do not require Connect or Pro.

| I need to… | Use | Pro? |
| --- | --- | --- |
| SSH from my phone to a computer I can already reach | Direct SSH | Free |
| Reach my computer across networks with my own tailnet | Personal Tailscale | Free |
| Reach a paired computer without a public IP, port forwarding, or a separate VPN | Nimote Connect managed route | Pro on Android and iOS |
| Keep terminals, tasks, and Agent sessions running after I disconnect | Host service | Pro |


The package also installs a Host service for persistent tasks and compatible Agent sessions after SSH authentication. It is not required for SSH or Terminal access.

| Feature | Connect | Host |
| --- | --- | --- |
| Purpose | Makes the computer's SSH server reachable through a paired Nimote route | Keeps managed terminals, tasks, and compatible Agents running on the computer |
| Required for direct SSH or your own Tailscale | No | No |
| Required when selecting a paired Connect computer | Yes | No |
| Required for managed Host sessions | The bundle installs it; the network route remains optional if SSH is already reachable | Yes |

Installing the bundle does not force you to use the managed Connect route: you can use its Host service over an SSH path you already control. For Host concepts and workflows, see [Host sessions](/docs/host); for app-guided setup, see [Install Nimote Connect for Host](/docs/host/getting-started).

## 1. Prepare the computer

Nimote Connect reaches the computer over OpenSSH. Before you begin, confirm that the computer is signed in, OpenSSH Server is running, and you can sign in to it with the same account from NimoteCode.

- **macOS:** sign in to the graphical desktop, then enable **System Settings → General → Sharing → Remote Login**.
- **Linux:** use an account with a systemd user session and make sure OpenSSH Server is running.
- **Windows:** sign in normally and make sure OpenSSH Server is running on TCP port 22. See [Windows SSH setup](/docs/windows-ssh-sftp) if needed.

Install Connect as that signed-in user. Do not use `sudo` on macOS or Linux, and do not run the Windows installer as another administrator account.

## 2. Download the correct package

<ConnectDownload />

If you choose manually, the archive name contains one of these target suffixes: `darwin-arm64`, `darwin-amd64`, `linux-amd64`, `linux-arm64`, `windows-amd64` or `windows-arm64`. Keep the archive and its matching `.sha256` file in the same folder.

## 3. Verify and extract the archive

Keep only the selected archive and its `.sha256` file in the download folder. In Terminal on macOS, run:

```sh
shasum -a 256 -c nimote-connect-*-darwin-*.tar.gz.sha256
```

On Linux:

```sh
sha256sum -c nimote-connect-*-linux-*.tar.gz.sha256
```

Continue only when the result ends in `OK`, then extract the complete archive. On Windows, open PowerShell in the download folder and run:

```powershell
$archives = @(Get-ChildItem ".\nimote-connect-*-windows-*.zip")
if ($archives.Count -ne 1) { throw "Keep exactly one Nimote Connect ZIP in this folder" }
$archive = $archives[0]
$expected = (Get-Content "$($archive.FullName).sha256").Split()[0]
$actual = (Get-FileHash $archive.FullName -Algorithm SHA256).Hash
if ($actual -ine $expected) { throw "SHA-256 verification failed" }
Expand-Archive $archive.FullName -DestinationPath . -Force
```

## 4. Install and pair

Open Terminal in the extracted package directory—the directory that contains `install.sh`—and run on macOS or Linux:

```sh
./install.sh
```

On Windows, open PowerShell in the extracted directory that contains `install.ps1` and run:

```powershell
.\install.ps1
```

The installer displays a device code when sign-in is required. Approve that code in NimoteCode using the account that should own this computer.

## 5. Enable remote access and verify it

The installed command is `~/.local/bin/nimoteconn` on macOS and Linux. On Windows it is `%LOCALAPPDATA%\NimoteConnect\nimoteconn.exe` and may not be on `PATH`.

Run these commands on macOS or Linux:

```sh
~/.local/bin/nimoteconn remote-access enable
~/.local/bin/nimoteconn remote-access status
~/.local/bin/nimoteconn doctor
```

Run the equivalent commands in Windows PowerShell:

```powershell
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" remote-access enable
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" remote-access status
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" doctor
```

Wait until `remote-access status` reports that the computer is ready or registered. Then open **Machines → Connect / Tailscale** in NimoteCode, select the computer and authenticate with an SSH account on that computer. Verify the SSH host fingerprint on the first connection.

If the selected release includes the optional NimoteConn desktop app, open `~/Applications/NimoteConn.app` on macOS or run `~/.local/bin/nimoteconn gui --connect` on Linux. The GUI and CLI change the same per-user remote-access setting. Current public Windows packages are CLI-only.

## Useful commands

| Command | Purpose |
| --- | --- |
| `nimoteconn status` | Check the Connect background service |
| `nimoteconn host status` | Check the bundled Host service |
| `nimoteconn remote-access status` | Check registration and public access |
| `nimoteconn remote-access enable` | Enable public access |
| `nimoteconn remote-access disable` | Disable public access |
| `nimoteconn doctor` | Check the version, SSH port and service state |
| `nimoteconn restart` | Restart Connect after a configuration change |
| `nimoteconn logout` | Unbind this computer from the account |

On Windows, replace `nimoteconn` with `& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe"`.

## Remote installation, updates and removal

On macOS and Linux, if the computer is already reachable over SSH, connect to it in NimoteCode and choose **Machines → Host → Install Nimote Connect**, or use the installation action under **Connect / Tailscale**. The wizard reads the stable release list from nimotecode.com, selects the matching package, downloads it from GitHub and verifies it. Automatic remote installation is not currently available for Windows; use the PowerShell steps above.

To update, download and verify the newer package for the same platform, extract it and rerun the installer as the original installation user. Let running Host tasks finish first. Existing pairing and Host data are retained. For an already paired computer, use `./install.sh --skip-login` on macOS/Linux or `.\install.ps1 -SkipLogin` on Windows.

To remove both services and their executables, run `./install.sh --uninstall` from an extracted macOS/Linux package or `.\install.ps1 -Uninstall` on Windows.

See [Host setup](/docs/host/getting-started) to use the bundled Host service.
