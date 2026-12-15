---
title: Documentation | NimoteCode
description: Explore NimoteCode documentation for its four modes, SSH and Android Local Linux, AI coding, Git and remote development.
---

# NimoteCode documentation

Start with [Quick start](/docs/quick-start) to open a workspace, edit a file, and run a command. Then choose the guide for the work you want to do.

In NimoteCode 2.5.0, you can [connect to a paired computer through personal Tailscale](/docs/ssh#paired-computers) or a [Pro Nimote Connect route](/docs/connect), [resume an SSH terminal with tmux](/docs/terminal#persistent-ssh-terminal), or [set up Nimote Connect over SSH](/docs/host/getting-started#install-over-ssh).

## Choose where your work runs

| I want to… | Start here | What to expect |
| --- | --- | --- |
| Edit files on my device | [Local and SSH workspaces](/docs/ssh) | A local folder gives file access. Running project commands needs SSH or Local Linux. |
| Use an existing computer or server | [Local and SSH workspaces](/docs/ssh) | Connect over SSH and use the project files and tools installed there. |
| Return to remote tasks after disconnecting | [Machines](/docs/host) | Install Nimote Connect on the computer, then connect over SSH. Host keeps managed processes running while it remains active. |
| Run Linux tools on Android | [Install and run a command](/docs/local-linux/getting-started) | Check device compatibility before installing Local Linux. This environment is available on supported Android devices. |

The four app modes choose the interface; the workspace chooses where files and commands live. Host adds a service on your computer. See [Quick start](/docs/quick-start) for mode selection.

## Find a guide

### Getting started

| Guide | Use it for |
| --- | --- |
| [Quick start](/docs/quick-start) | Open a workspace; Open and edit a file; Run a command; Run AI Agent |
| [NimoteCode FAQ](/docs/faq) | Compare workspace options, AI configuration, and feature requirements. |

### Workspaces and environments

| Guide | Use it for |
| --- | --- |
| [Local and SSH workspaces](/docs/ssh) | Choose a workspace; Open a local folder; Configure an SSH connection |
| [Windows SSH and SFTP](/docs/windows-ssh-sftp) | Configure Windows OpenSSH and troubleshoot SSH/SFTP access. |
| [Sync and Cache](/docs/sync-cache) | Select a transfer direction; Start and verify a transfer |
| [Docker and Dev Containers](/docs/docker) | Manage SSH-host resources; Control Compose services; Create an isolated workspace |

### Edit, run and use Git

| Guide | Use it for |
| --- | --- |
| [Code editor](/docs/editor) | Open files and switch tabs; Select and edit text; Navigate symbols and history |
| [Workspace search](/docs/search) | Search file contents; If no results appear |
| [Terminal](/docs/terminal) | Run workspace commands; Search, copy, and analyze output; Refresh the remote environment |
| [Tasks](/docs/tasks) | Create a reusable command; Run and inspect output |
| [Git and GitHub](/docs/source-control) | Review changes, commits, branches, and GitHub workflows. |
| [Language services (LSP)](/docs/lsp) | Check language-server setup; Use diagnostics and code actions |
| [Debugging](/docs/debug) | Prepare a debug session; Inspect a paused program |

### AI and extensions

| Guide | Use it for |
| --- | --- |
| [AI providers and models](/docs/configuration) | Configure model providers and test the AI connection. |
| [Chat, Agents and MCP](/docs/ai) | Choose Chat or Agent; Review plans and tools; Configure trusted MCP servers or ACP runtimes |
| [Custom plugins](/docs/plugins) | Build and test panels, actions, workflows, Agent tools, MCP references, and Android background jobs |

### Machines

Open **Machines → Add Machine** and choose SSH, Nimote Connect, Local Network, or Tailscale. Select the machine to open its workspace in IDE, Terminal, or AI. Install Nimote Connect to add the Host service for persistent sessions, remote tasks, and approvals. Host features require a compatible package, configured tools, and Pro access. Selecting a paired computer through the Nimote Connect managed route requires Pro on Android and iOS; direct SSH and personal Tailscale do not.

[Machines](/docs/host) · [Install Nimote Connect](/docs/host/getting-started) · [Get help](/docs/host/troubleshooting)

### Android Local Linux

[Android Local Linux](/docs/local-linux) · [Install and run a command](/docs/local-linux/getting-started) · [Get help](/docs/local-linux/troubleshooting)

### Settings and reference

| Guide | Use it for |
| --- | --- |
| [Settings](/docs/settings) | Set appearance, language, editor, and panel preferences. |
| [Account and subscription](/docs/account-subscription) | Check account status, restore purchases, and review feature access. |
| [Notifications](/docs/notifications) | Find completed or pending activity and open the corresponding session. |
| [Credentials and operation review](/docs/security) | Handle SSH credentials, model API keys, and operation approvals. |
| [Interface reference](/docs/screenshot-guide) | Find interface screenshots and procedures by feature. |

## Need help?

For connection problems, start with [FAQ](/docs/faq), [Windows SSH and SFTP](/docs/windows-ssh-sftp), [Host troubleshooting](/docs/host/troubleshooting), or [Local Linux troubleshooting](/docs/local-linux/troubleshooting), according to your environment.
