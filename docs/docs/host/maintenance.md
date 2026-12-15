---
title: "Service status and updates | Host service"
description: "Check the Nimote Connect services and update the bundled Host service."
---

# Service status and updates

Run these commands on the computer where Nimote Connect is installed, using the same user account that installed it. The `nimoteconn` CLI is installed at `~/.local/bin/nimoteconn` on macOS and Linux, and `%LOCALAPPDATA%\NimoteConnect\nimoteconn.exe` on Windows.

```sh
~/.local/bin/nimoteconn status
~/.local/bin/nimoteconn host status
```

In Windows PowerShell:

```powershell
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" status
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" host status
```

The first command checks the Connect service; the second checks the bundled Host service. If the CLI is on `PATH`, you can use `nimoteconn` in place of the full path.

## Update Nimote Connect

Finish active Host work before updating. On supported macOS and Linux computers, use the Nimote Connect update action in NimoteCode. For manual installation or removal, follow the [Nimote Connect guide](/docs/connect) and use the original installation account.

[Nimote Connect releases](https://github.com/mobiledevloperlab/nimote-connect/releases) · [Host service overview](/docs/host)
