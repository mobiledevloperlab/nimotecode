---
title: "Nimote Connect：无需开放公网端口的 SSH | NimoteCode"
description: "在手机上通过 Nimote Connect 托管路径连接已绑定电脑，无需公网 IP、端口转发或自建 VPN。安装免费；Android 和 iOS 上使用托管路径需要 Pro。"
lastUpdated: "2026-11-28"
pageClass: "seo-product-guide"
---

# 不开放公网端口，也能连接自己的电脑

Nimote Connect 是 NimoteCode 的电脑端配套组件。在要连接的电脑上安装并完成账号绑定，然后在 NimoteCode 中选择这台已绑定电脑。托管路径无需公网 IP、端口转发或自建 VPN，即可承载 SSH 流量。

```
手机（NimoteCode）
  → Nimote Connect 托管路径
  → 已绑定电脑（SSH 服务）
```

## 哪些免费，哪些需要 Pro

| 能力 | 免费版 | Pro |
| --- | --- | --- |
| 直连可访问的 SSH 地址 | 是 | 是 |
| 个人 Tailscale | 是 | 是 |
| Nimote Connect 托管路径 | 否 | 是（Android 和 iOS） |
| NimoteHost 会话 | 否 | 是 |

安装 Nimote Connect 免费。托管路径和 App 内 Host 会话需要 Pro；直连 SSH 和个人 Tailscale 仍然免费。

## 三步完成设置

1. 在电脑上安装 macOS、Linux 或 Windows 版 Nimote Connect。安装包包含 `nimoteconn` CLI 和 NimoteHost 服务。
2. 将电脑与 Nimote 账号绑定，并在 GUI 或 CLI 中启用远程访问。
3. 在 NimoteCode 中打开 **开发主机 -> Connect / Tailscale**，选择已绑定电脑，并使用这台电脑的 SSH 账号登录。首次连接请核对主机指纹。

Windows 当前仅提供 CLI 包。[安装指南](/zh/docs/connect)包含安装包选择、校验、安装、升级和卸载步骤。

## 哪些仍由你控制

- 托管路径不会在电脑上开放公网 SSH 入站端口。
- 登录仍使用 SSH 账号认证，并核对主机密钥。
- 可随时关闭远程访问，或运行 `nimoteconn logout` 解除绑定。
- Host API 仅监听本机回环地址，Host 凭据留在电脑上。
- Nimote Connect 不是通用 VPN；它只提供通往已绑定电脑 SSH 服务的路径。

## 用 Host 保持会话运行

Nimote Connect 还会安装 NimoteHost。使用 Host 时，托管终端、任务和兼容 Agent 会话会在客户端断开后继续在电脑上运行。重新连接后可查看输出并处理审批。Host 会话需要 Pro。 如果你还需要一张覆盖多个服务的私有网络，可先阅读 [Nimote Connect 与 Tailscale 怎么选](/zh/blog/nimote-connect-vs-tailscale)。

<div class="seo-cta">
  <p><strong>设置 Nimote Connect</strong></p>
  <p class="seo-cta-actions">
    <a href="/zh/docs/connect" class="home-page-btn primary">安装指南</a>
    <a href="/zh/download" class="home-page-btn secondary">下载 NimoteCode</a>
    <a href="/zh/pro" class="home-page-btn tertiary">免费版与 Pro</a>
  </p>
</div>
