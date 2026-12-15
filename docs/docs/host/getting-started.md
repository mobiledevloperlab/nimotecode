---
title: "Install Nimote Connect for Host sessions | NimoteCode"
description: "Install Nimote Connect and use its Host service for managed sessions over SSH."
---

# Install Nimote Connect for Host sessions

Nimote Connect packages the `nimoteconn` CLI and the Connect and Host services. Connect handles device binding and optional public transport. The Host service supports managed sessions over an authenticated SSH connection. Managed public routing and in-app Host sessions require Pro on Android and iOS.

## Install from NimoteCode {#install-over-ssh}

In NimoteCode, open **Machines**, select the computer’s SSH connection, and open **Host**. Choose **Install Nimote Connect**. On supported 64-bit macOS and Linux systems, the wizard downloads and verifies the matching package, installs it over SSH, and can later update it. Use an SSH account that can access the project. Keep the computer and SSH service running while managed work is active.

## Install manually {#host-install}

Download the matching archive and SHA-256 file from [Nimote Connect releases](https://github.com/mobiledevloperlab/nimote-connect/releases). Verify the archive before extracting it. As the same user you use for SSH, run `./install.sh` on macOS or Linux, or `.\install.ps1` in Windows PowerShell. Current public Windows packages are CLI-only; desktop GUI availability depends on the release package.

Use `nimoteconn host status` to check Host, and `nimoteconn doctor` to collect a diagnostic report. The exact Host options depend on the installed package, configured tools, and account access.

[Host sessions](/docs/host) · [Package compatibility](/docs/host/compatibility) · [Nimote Connect setup](/docs/connect)
