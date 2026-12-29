# NimoteCode 官方产品与媒体资料

核对日期：2026-12-02。此文件是官网、开发者演示、独立评测和媒体沟通的事实来源，不代表第三方评价或推荐。版本、权益和截图在使用前应按下方来源再次核对。

## 一句话定位

NimoteCode is a mobile IDE and SSH workspace for Android, iPhone and iPad, with code editing, terminal, Git and optional AI in one project context.

中文：NimoteCode 是面向 Android、iPhone 和 iPad 的移动 IDE 与 SSH 工作区，把代码编辑、终端、Git 和可选 AI 放在同一个项目上下文中。

## 产品简介

NimoteCode lets developers open device files, work on a supported Android Local Linux environment, or connect to an existing development host over SSH. It combines an editor, Explorer, terminal, Git and GitHub workflows, AI Chat and Agent, LSP, debugging, tasks and remote session tools. Direct SSH and personal Tailscale are available in Free. Pro adds advanced workflows, Host sessions and the managed Nimote Connect route. AI uses the developer's own provider or compatible endpoint; model credits are not included.

实际限制：iPhone 和 iPad 不提供 Local Linux；本地文件夹本身不提供 Linux 命令环境；SSH 与 Nimote Connect 需要一台开启 SSH 的电脑或服务器；工具链、LSP、调试器和模型能力取决于用户配置的环境；NimoteCode 不内置手机本地 AI 模型。

## 已核对的发布信息

- NimoteCode 稳定版：2.5.0，公开日期 2026-11-29。
- Nimote Connect 稳定版：1.2.1，GitHub 发布日期 2026-11-28。
- Android：Google Play 页面显示 2.5.0；应用最低 Android 7.0。Local Linux 另需 Android 8+、64 位 ARM64 或 x86_64。
- iPhone / iPad：App Store 页面显示 2.5.0；最低 iOS / iPadOS 15.6。

## 官方链接

- 官网：<https://nimotecode.com/>
- 下载与安装选择：<https://nimotecode.com/download>
- Google Play：<https://play.google.com/store/apps/details?id=com.nimote.nimotecode>
- App Store：<https://apps.apple.com/app/nimotecode-ai-code-ssh-ide/id6776158253>
- 文档：<https://nimotecode.com/docs/quick-start>
- Free / Pro：<https://nimotecode.com/pro>
- 发布记录：<https://nimotecode.com/releases/>
- NimoteCode GitHub：<https://github.com/mobiledevloperlab/nimotecode>
- Nimote Connect GitHub Releases：<https://github.com/mobiledevloperlab/nimote-connect/releases>
- Host 安装指南：<https://nimotecode.com/docs/host>
- 支持：<https://nimotecode.com/support>；私密联系：support@nimotecode.com

## 可复用产品截图

- 主工作区：`docs/public/screenshots/nimote-pro.webp`
- 编辑器：`docs/public/screenshots/editor-code-selection-framed.svg`
- AI 工作区：`docs/public/screenshots/ai-chat-welcome-framed.svg`
- 终端：`docs/public/screenshots/terminal-command-output-framed.svg`
- Git 变更：`docs/public/screenshots/source-control-changes-framed.svg`
- Host 模式：`docs/public/screenshots/host-mode-framed.svg`
- App 图标：`docs/public/app_icon.png`、`docs/public/app_icon_rounded.png`

上述 Android 产品图来自 NimoteCode 2.6.0 真机截图。各原图版本见 `docs/public/images/placeholders/sources.json`，博客配图及视频封面的来源见 `docs/public/screenshots/editorial-sources.json`。

## 功能事实清单

- Android、iPhone、iPad 的本地文件编辑。
- 通过直接 SSH、个人 Tailscale 或 Pro Nimote Connect 管理路径访问开发主机。
- 受支持 Android 设备上的免 root Ubuntu Local Linux。
- 编辑器、Explorer、终端、基础 Git/GitHub、AI Chat/Agent、LSP、调试、任务和 Host 工作流；具体 Free / Pro 边界以官网 Pro 表和 App entitlement 为准。
- AI 为 BYOK；支持官方列出的提供商模板、Ollama 和自定义 OpenAI-compatible endpoint。

## 对外发布前核对

1. 对比 Google Play、App Store、GitHub Releases 与 `docs/.vitepress/theme/data/releases.ts`。
2. 对比 Free / Pro 文案与 `docs/docs/account-subscription.md` 及 App 当前 entitlement。
3. 标注截图的 App 版本、设备、系统和拍摄日期。
4. 只有实际测试才写性能数据；保留命令、设备、样本和限制。
5. 不使用“最佳”“最快”或第三方推荐等无法由独立证据支持的表述。
