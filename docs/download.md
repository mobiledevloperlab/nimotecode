---
title: Download NimoteCode | Mobile IDE for Android and iOS
description: Download NimoteCode, the mobile AI development workspace for local and SSH projects. Edit, run, review and verify real projects from Android, iPhone or iPad.
lastUpdated: "2026-12-02"
---

<DownloadPage />

## Choose the right setup

The current stable release is **NimoteCode 2.5.0**, published November 29, 2026. Install the mobile app first, then choose where the project and its command-line tools will run.

| Platform | Minimum requirement | What runs on the device |
| --- | --- | --- |
| Android | Android 7.0 or later | Local file editing; Local Linux needs Android 8+ and a 64-bit ARM64 or x86_64 device |
| iPhone | iOS 15.6 or later | Local file editing and the NimoteCode interface |
| iPad | iPadOS 15.6 or later | Local file editing and the tablet interface |

You do **not** need a computer to edit device files. A supported Android device can also run the optional Ubuntu-based Local Linux environment without root. iPhone and iPad do not include Local Linux. Project commands need Android Local Linux or another computer/server reached through SSH.

| Connection | Best when | Requirement |
| --- | --- | --- |
| Local | The project is stored on the phone or tablet | No computer; editing alone does not provide a Linux toolchain |
| Direct SSH or personal Tailscale | You already have a reachable development host | An SSH server and your own network or Tailscale setup; available in Free |
| Nimote Connect | The computer has no public IP and you do not want port forwarding or a separate VPN | Nimote Connect on the computer, SSH enabled, and Pro for the managed route |

## Free, Pro, trial and AI costs

Free includes local and SSH workspaces, basic Git, up to two active terminals, basic LSP and debugging, basic Android Local Linux, AI Chat, and 10 built-in Agent tasks per day. Pro adds advanced Git and GitHub workflows, more terminals, Host sessions, the managed Nimote Connect route, Docker, advanced language/debugger tools, and unlimited built-in Agent tasks. See the complete [Free and Pro comparison](/pro); the app shows available plans, regional prices, and trial eligibility. An eligible account can claim a **14-day Pro trial** and returns to Free afterward unless it has another valid Pro entitlement.

AI is BYOK: add your own provider credentials or a reachable compatible endpoint such as Ollama. Provider usage is billed separately, no model credits are included, and NimoteCode does not bundle a phone-local AI model.

Review [2.5.0 release notes](/releases/2.5.0), [all releases](/releases/), or the [official GitHub release assets and checksums](https://github.com/mobiledevloperlab/nimotecode/releases/tag/v2.5.0) before installing outside an app store.

<div class="download-page">
<section style="margin-top: var(--nimote-space-10)">
  <div class="download-page__section-heading">
    <div><h2>Desktop companion</h2><p>Install Nimote Connect on the computer you want to reach. It includes NimoteHost.</p></div>
    <a class="download-page__releases" href="/docs/connect">Setup guide <span aria-hidden="true">↗</span></a>
  </div>
  <div class="download-page__platforms" style="grid-template-columns: 1fr">
    <a class="download-page__platform" href="https://github.com/mobiledevloperlab/nimote-connect/releases" target="_blank" rel="noopener noreferrer">
      <span><strong>Nimote Connect</strong><span>macOS · Linux · Windows · CLI nimoteconn</span></span>
      <svg class="download-page__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5" /></svg>
    </a>
  </div>
  <p class="download-page__note">Free to install. The managed Connect route requires Pro on Android and iOS; direct SSH and personal Tailscale are free.</p>
</section>
</div>
