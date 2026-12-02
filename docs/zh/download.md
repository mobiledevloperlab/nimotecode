---
title: 下载 NimoteCode | Android 与 iOS 移动 IDE
description: 下载 NimoteCode 移动 AI 开发工作台，在 Android、iPhone 或 iPad 上编辑、运行、审查并验证本地或 SSH 项目。
lastUpdated: "2026-12-02"
---

<DownloadPage />

## 选择适合你的安装方式

当前稳定版是 **NimoteCode 2.5.0**，发布于 2026 年 11 月 29 日。先安装移动 App，再决定项目和命令行工具运行在哪里。

| 平台 | 最低要求 | 设备端能力 |
| --- | --- | --- |
| Android | Android 7.0+ | 可编辑本地文件；Local Linux 需要 Android 8+、64 位 ARM64 或 x86_64 设备 |
| iPhone | iOS 15.6+ | 本地文件编辑和 NimoteCode 工作界面 |
| iPad | iPadOS 15.6+ | 本地文件编辑和平板工作界面 |

只编辑设备文件时**不需要电脑**。受支持的 Android 设备还可免 root 运行可选的 Ubuntu Local Linux；iPhone 和 iPad 不提供 Local Linux。运行项目命令需要 Android Local Linux，或通过 SSH 连接另一台电脑/服务器。

| 连接方式 | 适用场景 | 前提 |
| --- | --- | --- |
| Local | 项目保存在手机或平板 | 无需电脑；仅打开本地文件夹不会自动获得 Linux 工具链 |
| 直连 SSH / 个人 Tailscale | 已有可访问的开发主机 | 主机开启 SSH，并自行配置网络或 Tailscale；Free 可用 |
| Nimote Connect | 电脑没有公网 IP，且不想端口转发或单独配置 VPN | 电脑安装 Nimote Connect、开启 SSH；托管路径需要 Pro |

## Free、Pro、试用与 AI 费用

Free 包含本地与 SSH 工作区、基础 Git、最多两个活动终端、基础 LSP 与调试、基础 Android Local Linux、AI Chat，以及每天 10 次内置 Agent 任务。Pro 增加高级 Git/GitHub、更多终端、Host 会话、Nimote Connect 托管路径、Docker、高级语言/调试工具和不限次数的内置 Agent 任务。完整权益见 [Free 与 Pro](/zh/pro)；具体计划、地区价格和试用资格以 App 显示为准。符合条件的账户可领取 **14 天 Pro 试用**，到期后如无其他有效 Pro 权益会回到 Free。

AI 采用 BYOK：使用你自己的模型服务凭据，也可配置能够访问的 Ollama 等兼容端点。模型费用由提供商另行收取，订阅不含模型额度，NimoteCode 也不内置在手机本地运行的 AI 模型。

安装非商店版本前，请查看 [2.5.0 发布说明](/zh/releases/2.5.0)、[全部版本](/zh/releases/)以及[官方 GitHub 资产与校验文件](https://github.com/mobiledevloperlab/nimotecode/releases/tag/v2.5.0)。

<div class="download-page">
<section style="margin-top: var(--nimote-space-10)">
  <div class="download-page__section-heading">
    <div><h2>桌面端组件</h2><p>在要连接的电脑上安装 Nimote Connect，其中包含 NimoteHost。</p></div>
    <a class="download-page__releases" href="/zh/docs/connect">安装指南 <span aria-hidden="true">↗</span></a>
  </div>
  <div class="download-page__platforms" style="grid-template-columns: 1fr">
    <a class="download-page__platform" href="https://github.com/mobiledevloperlab/nimote-connect/releases" target="_blank" rel="noopener noreferrer">
      <span><strong>Nimote Connect</strong><span>macOS · Linux · Windows · CLI nimoteconn</span></span>
      <svg class="download-page__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5" /></svg>
    </a>
  </div>
  <p class="download-page__note">安装免费。App 内使用托管公网路径需要 Pro（Android 和 iOS）；直连 SSH 和个人 Tailscale 免费。</p>
</section>
</div>
