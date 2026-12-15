---
title: "服务状态与更新 | Host 服务"
description: "检查 Nimote Connect 服务并更新随包安装的 Host 服务。"
---

# 服务状态与更新

在安装 Nimote Connect 的电脑上，使用原安装账号运行命令。macOS 和 Linux 的 CLI 路径为 `~/.local/bin/nimoteconn`；Windows 路径为 `%LOCALAPPDATA%\NimoteConnect\nimoteconn.exe`。

```sh
~/.local/bin/nimoteconn status
~/.local/bin/nimoteconn host status
```

Windows PowerShell：

```powershell
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" status
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" host status
```

第一条命令检查 Connect 服务，第二条检查随包安装的 Host 服务。如果 CLI 已加入 `PATH`，可直接使用 `nimoteconn` 代替完整路径。

## 更新 Nimote Connect

更新前请先结束正在运行的 Host 工作。在受支持的 macOS 和 Linux 电脑上，可通过 NimoteCode 中的 Nimote Connect 更新入口更新。手动安装或卸载请参阅 [Nimote Connect 指南](/zh/docs/connect)，并使用原安装账号。

[Nimote Connect Releases](https://github.com/mobiledevloperlab/nimote-connect/releases) · [Host 服务概览](/zh/docs/host)
