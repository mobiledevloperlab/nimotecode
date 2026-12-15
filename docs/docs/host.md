---
title: "Host sessions with Nimote Connect | NimoteCode"
description: "Use the Host service installed by Nimote Connect for persistent terminal, task, and supported Agent sessions over SSH."
---

# Host sessions with Nimote Connect

Nimote Connect installs two per-user services on supported macOS and Linux packages: Connect for device binding and optional public transport, and Host for managed sessions and GitHub Issue workflows. The Windows packages currently provide the `nimoteconn` CLI. A desktop GUI is included only when the release explicitly offers it.

## Connect and Host have separate roles

NimoteCode always uses SSH for host authentication and remote work. Nimote Connect can provide an optional network route to a paired computer's SSH server. The bundled Host service is reached over the authenticated SSH connection and can keep supported terminals, tasks, and Agent sessions running after the phone disconnects.

| Need | What to use |
| --- | --- |
| Connect to an SSH server or your own Tailscale network | SSH; Nimote Connect is optional |
| Select a paired computer through **Connect / Tailscale** | Nimote Connect with device binding and remote access enabled |
| Browse files, use IDE features, or open an ordinary SSH terminal | An authenticated SSH connection; Host is not required |
| Resume managed sessions after disconnecting | The Host service installed by Nimote Connect and a compatible Host entitlement |

Installing Nimote Connect does not require you to use its managed network route. It can install and manage the Host service while you connect over an SSH path you already control. Direct SSH and personal Tailscale remain free; managed public routing and in-app Host sessions require Pro on Android and iOS.

## Install and connect

[Install Nimote Connect](/docs/connect) · [Host setup](/docs/host/getting-started) · [Package compatibility](/docs/host/compatibility)

Install Nimote Connect on the computer that runs your project, using the package for its operating system and CPU. On macOS and Linux, NimoteCode can install or update it over SSH on supported systems. Windows installation uses the published CLI package and its PowerShell installer. Keep the computer, SSH service, and Host service running while managed work is active.

Use the `nimoteconn` CLI to check Connect and Host status or create a diagnostic report. Host commands are available through `nimoteconn host`. The exact desktop interface depends on the release package. Agent and task options depend on the installed Host version, configured tools, and account access.

## What Host mode provides

Host mode can resume compatible terminal and Agent sessions, show task progress and approvals, and expose available verification results. Host uses the computer's existing project files and tools. A service or operating-system restart does not restore processes that were running before it.

Some capabilities depend on the installed Nimote Connect package, compatible Host protocol, configured Agent tools, and Pro access. Standard SSH workspaces, file access, and ordinary terminals do not require Host.
