---
title: "为 Host 会话安装 Nimote Connect | NimoteCode"
description: "安装 Nimote Connect，通过 SSH 使用随包提供的 Host 服务管理远程会话。"
---

# 为 Host 会话安装 Nimote Connect

Nimote Connect 安装包包含 `nimoteconn` CLI，以及 Connect 和 Host 两项服务。Connect 负责设备绑定和可选的公网传输；Host 服务通过已认证的 SSH 连接提供托管会话。在 Android 和 iOS 上，托管公网路径和 App 内 Host 会话需要 Pro。

## 从 NimoteCode 安装 {#install-over-ssh}

在 NimoteCode 中打开**开发主机**，选择电脑的 SSH 连接，再打开 **Host** 并选择**安装 Nimote Connect**。在受支持的 64 位 macOS 和 Linux 系统上，安装向导会下载并校验对应安装包，通过 SSH 安装，之后也可用于更新。请使用有权访问项目的 SSH 账号。托管工作运行期间，请保持电脑和 SSH 服务运行。

## 手动安装 {#host-install}

从 [Nimote Connect 发布页](https://github.com/mobiledevloperlab/nimote-connect/releases)下载对应安装包及 SHA-256 校验文件，校验后再解压。使用与 SSH 相同的系统账号，在 macOS 或 Linux 运行 `./install.sh`；在 Windows PowerShell 运行 `.\install.ps1`。当前公开的 Windows 安装包仅提供 CLI；桌面 GUI 是否包含取决于具体发布包。

使用 `nimoteconn host status` 查看 Host 状态，用 `nimoteconn doctor` 生成诊断报告。具体 Host 选项取决于已安装的安装包、工具配置和账号权益。

[Host 会话](/zh/docs/host) · [安装包兼容性](/zh/docs/host/compatibility) · [Nimote Connect 安装指南](/zh/docs/connect)
