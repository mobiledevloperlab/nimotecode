---
title: NimoteCode FAQ | Mobile IDE Questions
description: Concise answers about NimoteCode local, Android Local Linux and SSH workspaces, AI provider profiles, Git Source Control, remote Tasks and Pro access.
---

# NimoteCode FAQ

The limits below follow the 2.5.0 comparison. Check your installed version and [Free and Pro](/pro) for account-specific access.

<!-- faq:start -->

## Is NimoteCode only an SSH client?

No. NimoteCode can open a local project, use Android Local Linux, or connect to an SSH workspace, and brings Explorer, Editor, Terminal, Git workflows, AI assistance and diagnostic panels into the same project context.

## Can I use it without Pro?

Edit files, connect to SSH workspaces, use up to two terminals at once, including terminal search, access basic LSP completion, diagnostics, navigation and debugging, use standalone AI chat with your own model service, review and write basic Git including fetch, push, pull, branches, staging and commits, and view Git diffs and history for free. Basic LSP requires a configured language server. Basic Android Local Linux is free on supported devices. Free includes 10 built-in Agent tasks per day and remote content search; the Agent allowance resets at 00:00 UTC. [Free and Pro](/pro).

## Can I connect to a paired computer without Pro?

Direct SSH and personal Tailscale are free. Selecting a paired computer through Nimote Connect's managed public route requires Pro on Android and iOS, plus a paired computer with remote access enabled. See [Nimote Connect](/docs/connect).

## Which AI providers can I configure?

The app provides provider templates and supports compatible custom endpoints. Provider availability, model access and cost are determined by your own provider account and settings. See [Configuration](/docs/configuration).

## What does Source Control support?

Free includes Git status, diffs, history, staging, unstaging, commits, fetch, push, pull, creating or switching branches, and GitHub cloning. Renaming or deleting branches, stashes, manual merge and rebase, bulk discards, Git AI and advanced GitHub integration require Pro.

## Are Tasks local or remote?

Tasks are designed for repeatable command workflows in an SSH workspace. Commands run in the connected workspace. The default working directory is the workspace root unless the task specifies another directory.

## Do LSP and Debug work for every project?

They depend on a compatible language server or debug adapter being configured on the remote host and on the project’s setup. Basic LSP diagnostics, completion, navigation and basic debugging are free. Advanced code actions, guided language-server installation, and debug expressions and watches require Pro and configured tools. See [LSP](/docs/lsp) and [Debug](/docs/debug).

<!-- faq:end -->
