---
title: "Nimote Connect 下载、安装与升级"
description: "为 macOS、Linux 或 Windows 选择并校验正确的 Nimote Connect 安装包，完成安装、绑定和远程访问。"
---

# Nimote Connect 下载、安装与升级

Nimote Connect 提供通往电脑 SSH 服务的托管网络路径。若要在 NimoteCode 的 **Connect / Tailscale** 列表中选择通过这条托管路径连接的已绑定电脑，需要在电脑上安装它。如果你已有可访问的 SSH 地址，或自己配置了 Tailscale IP / MagicDNS，可直接使用 SSH，不需要 Connect。

在 Android 和 iOS 上，通过 Nimote Connect 托管路径选择已绑定电脑需要 Pro；桌面安装包可免费安装。直连 SSH 和个人 Tailscale 不需要 Connect 或 Pro。

| 我的需求 | 使用方式 | 是否需要 Pro |
| --- | --- | --- |
| 从手机 SSH 到已经可访问的电脑 | 直连 SSH | 免费 |
| 通过自己的 tailnet 跨网络访问电脑 | 个人 Tailscale | 免费 |
| 无需公网 IP、端口转发或自建 VPN，连接已绑定电脑 | Nimote Connect 托管路径 | Android 和 iOS 需 Pro |
| 断开连接后继续运行终端、任务和 Agent 会话 | Host 服务 | Pro |


安装包还会部署 Host 服务。Host 用于 SSH 认证后的持久任务和 Agent 会话，但并不是通过 SSH 或终端访问电脑的前提。

| 功能 | Connect | Host |
| --- | --- | --- |
| 作用 | 通过已绑定的 Nimote 路径访问电脑的 SSH 服务 | 在电脑上持续运行托管终端、任务和兼容 Agent |
| 直连 SSH 或自建 Tailscale 是否需要 | 不需要 | 不需要 |
| 从 Connect 列表选择已绑定电脑是否需要 | 需要 | 不需要 |
| 使用托管 Host 会话是否需要 | 安装包会部署，但已有 SSH 可达路径时无需启用 Connect 路径 | 需要 |

安装整个包不代表必须启用 Connect 托管路径：你可以通过自己已有的 SSH 路径使用其中的 Host 服务。概念与使用场景参阅 [Host 会话](/zh/docs/host)，App 引导安装参阅 [为 Host 安装 Nimote Connect](/zh/docs/host/getting-started)。

## 1. 准备电脑

Nimote Connect 通过 OpenSSH 连接电脑。开始前，请确认这台电脑已登录、OpenSSH Server 可用，并且你能在 NimoteCode 中用同一账号登录。

- **macOS**：登录图形桌面，然后在「系统设置 → 通用 → 共享」开启「远程登录」。
- **Linux**：使用具有 systemd 用户会话的账号，并确认 OpenSSH Server 已运行。
- **Windows**：正常登录系统，并确认 OpenSSH Server 正在监听 TCP 22；需要时参阅 [Windows SSH 配置](/zh/docs/windows-ssh-sftp)。

请始终使用这个已登录用户安装。macOS / Linux 不要使用 `sudo`；Windows 不要切换到另一个管理员账号运行安装器。

## 2. 下载正确的安装包

<ConnectDownload />

手动选择时，文件名包含以下平台与架构标识：`darwin-arm64`、`darwin-amd64`、`linux-amd64`、`linux-arm64`、`windows-amd64`、`windows-arm64`。请把压缩包和同名 `.sha256` 文件放在同一目录。

## 3. 校验并解压

下载目录只保留所选压缩包及其 `.sha256` 文件。macOS 终端运行：

```sh
shasum -a 256 -c nimote-connect-*-darwin-*.tar.gz.sha256
```

Linux：

```sh
sha256sum -c nimote-connect-*-linux-*.tar.gz.sha256
```

只有结果末尾显示 `OK` 才继续，然后完整解压压缩包。Windows 请在下载目录打开 PowerShell：

```powershell
$archives = @(Get-ChildItem ".\nimote-connect-*-windows-*.zip")
if ($archives.Count -ne 1) { throw "此目录必须只保留一个 Nimote Connect ZIP" }
$archive = $archives[0]
$expected = (Get-Content "$($archive.FullName).sha256").Split()[0]
$actual = (Get-FileHash $archive.FullName -Algorithm SHA256).Hash
if ($actual -ine $expected) { throw "SHA-256 校验失败" }
Expand-Archive $archive.FullName -DestinationPath . -Force
```

## 4. 安装并绑定

macOS / Linux：在解压后包含 `install.sh` 的目录打开终端，以普通用户运行：

```sh
./install.sh
```

Windows：在解压后包含 `install.ps1` 的目录打开 PowerShell，以当前登录用户运行：

```powershell
.\install.ps1
```

需要登录时，安装器会显示设备码。请在 NimoteCode 中使用拥有这台电脑的账号批准该设备码。

## 5. 开启远程访问并验证

macOS / Linux 安装后的命令为 `~/.local/bin/nimoteconn`。Windows 程序为 `%LOCALAPPDATA%\NimoteConnect\nimoteconn.exe`，它可能不在 `PATH` 中。

macOS / Linux：

```sh
~/.local/bin/nimoteconn remote-access enable
~/.local/bin/nimoteconn remote-access status
~/.local/bin/nimoteconn doctor
```

Windows PowerShell：

```powershell
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" remote-access enable
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" remote-access status
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" doctor
```

等待 `remote-access status` 显示电脑已经就绪或注册成功。然后在 NimoteCode 中打开 **开发主机 → Connect / Tailscale**，选择电脑并使用这台电脑的 SSH 账号认证；首次连接请核对 SSH 主机指纹。

如果所选版本包含可选的 NimoteConn 桌面程序，macOS 可打开 `~/Applications/NimoteConn.app`，Linux 可运行 `~/.local/bin/nimoteconn gui --connect`。GUI 和 CLI 操作的是同一用户的远程访问开关。当前公开的 Windows 包只有 CLI。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `nimoteconn status` | 查看 Connect 后台服务 |
| `nimoteconn host status` | 查看随包安装的 Host 服务 |
| `nimoteconn remote-access status` | 查看注册和远程访问状态 |
| `nimoteconn remote-access enable` | 开启远程访问 |
| `nimoteconn remote-access disable` | 关闭远程访问 |
| `nimoteconn doctor` | 检查版本、SSH 端口和服务状态 |
| `nimoteconn restart` | 配置变化后重启 Connect |
| `nimoteconn logout` | 解除这台电脑的账号绑定 |

Windows PowerShell 中，把 `nimoteconn` 换成 `& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe"`。

## 远程安装、升级与卸载

macOS / Linux 如果已经能通过 SSH 访问，可先在 NimoteCode 中连接，再选择 **开发主机 → Host → 安装 Nimote Connect**，也可以使用 **Connect / Tailscale** 下的安装入口。向导会从 nimotecode.com 读取正式发行清单，选择匹配的安装包，再从 GitHub 下载并校验。Windows 目前不支持自动远程安装，请使用上面的 PowerShell 步骤。

升级时，下载并校验同一平台的新版本，完整解压后使用原安装用户重新运行安装器。请先结束正在运行的 Host 任务；设备绑定和 Host 数据会保留。已绑定电脑可在 macOS / Linux 使用 `./install.sh --skip-login`，Windows 使用 `.\install.ps1 -SkipLogin`。

卸载两个服务和程序：macOS / Linux 在解压目录运行 `./install.sh --uninstall`；Windows 运行 `.\install.ps1 -Uninstall`。

如何使用随包安装的 Host，请参阅 [Host 安装说明](/zh/docs/host/getting-started)。
