---
title: "通过 Nimote Connect 使用 Host 会话 | NimoteCode"
description: "通过 SSH 使用 Nimote Connect 安装的 Host 服务，继续终端、任务和受支持的 Agent 会话。"
---

# 通过 Nimote Connect 使用 Host 会话

Nimote Connect 在受支持的 macOS 和 Linux 安装包中部署两个用户级服务：Connect 负责设备绑定和可选的公网传输，Host 负责托管会话与 GitHub Issue 工作流。当前 Windows 安装包提供 `nimoteconn` CLI；只有发布包明确包含时才提供桌面 GUI。

## Connect 与 Host 分工不同

NimoteCode 使用 SSH 验证主机身份并访问远程工作区。Nimote Connect 可选地为已绑定电脑的 SSH 服务提供网络路径。随包安装的 Host 服务则通过已认证的 SSH 连接使用，可在手机断开后继续运行受支持的终端、任务和 Agent 会话。

| 需求 | 所需方式 |
| --- | --- |
| 连接 SSH 服务或自己的 Tailscale 网络 | 使用 SSH；Nimote Connect 可选 |
| 在 **Connect / Tailscale** 中选择已绑定电脑 | Nimote Connect、设备绑定并开启远程访问 |
| 浏览文件、使用 IDE 功能或打开普通 SSH 终端 | 已认证的 SSH 连接；不需要 Host |
| 断线后恢复托管会话 | Nimote Connect 安装的 Host 服务及兼容的 Host 权益 |

安装 Nimote Connect 不代表必须使用其托管网络路径。它可以安装和管理 Host 服务，同时继续通过你已有的 SSH 路径连接。直连 SSH 和个人 Tailscale 免费；Android 和 iOS 上的托管公网路径及 App 内 Host 会话需要 Pro。

## 安装并连接

[安装 Nimote Connect](/zh/docs/connect) · [Host 安装指南](/zh/docs/host/getting-started) · [安装包兼容性](/zh/docs/host/compatibility)

在运行项目的电脑上按系统和 CPU 架构安装 Nimote Connect。在受支持的 macOS 和 Linux 系统上，NimoteCode 可通过 SSH 安装或更新。Windows 使用公开的 CLI 安装包及 PowerShell 安装程序。托管工作运行期间，请保持电脑、SSH 服务和 Host 服务运行。

可用 `nimoteconn` CLI 查看 Connect 与 Host 状态或生成诊断报告；Host 命令通过 `nimoteconn host` 调用。桌面界面取决于对应发布包是否包含 GUI。Agent 和任务选项取决于已安装的 Host 版本、工具配置及账号权益。

## Host 模式能做什么

Host 模式可恢复兼容的终端和 Agent 会话，显示任务进展与审批，并呈现可用的验证结果。Host 使用电脑上已有的项目文件和开发工具。服务或操作系统重启后，重启前运行的进程不会自动恢复。

部分能力取决于 Nimote Connect 安装包、兼容的 Host 协议、已配置的 Agent 工具及 Pro 权益。普通 SSH 工作区、文件访问和终端不需要 Host。
