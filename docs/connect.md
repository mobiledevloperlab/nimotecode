---
title: "Nimote Connect: public SSH to your computer | NimoteCode"
description: "Connect your phone to a paired computer without a public IP, port forwarding, or a separate VPN. Nimote Connect is free to install; the managed route requires Pro on Android and iOS."
lastUpdated: "2026-11-28"
pageClass: "seo-product-guide"
---

# Reach your computer without opening a port

Nimote Connect is the desktop companion for NimoteCode. Install it on the computer you want to reach, pair it with your account, and select the paired computer in NimoteCode. The managed route carries SSH traffic without a public IP, port forwarding, or a separate VPN.

```
Phone (NimoteCode)
  → Nimote Connect route
  → Paired computer (SSH server)
```

## What is free and what needs Pro

| Capability | Free | Pro |
| --- | --- | --- |
| Direct SSH to a reachable address | Yes | Yes |
| Personal Tailscale | Yes | Yes |
| Nimote Connect managed route | No | Yes, on Android and iOS |
| NimoteHost sessions | No | Yes |

Installing Nimote Connect is free. The managed route and in-app Host sessions require Pro. Direct SSH and personal Tailscale remain free.

## Set up in three steps

1. Install Nimote Connect for macOS, Linux, or Windows on the computer. The package includes the `nimoteconn` CLI and the NimoteHost service.
2. Pair the computer with your Nimote account and enable remote access in the GUI or CLI.
3. In NimoteCode, open **Machines -> Connect / Tailscale**, select the paired computer, and sign in with an SSH account on that computer. Verify the host fingerprint on the first connection.

The Windows package is CLI-only. The [setup guide](/docs/connect) covers package selection, checksums, installation, updates, and removal.

## What stays under your control

- The route does not open an inbound public SSH port on the computer.
- SSH authentication and host-key verification still protect the login.
- Disable remote access at any time, or run `nimoteconn logout` to unbind the computer.
- The Host API listens only on loopback, and Host credentials stay on the computer.
- Nimote Connect is not a general-purpose VPN; it provides a route to the paired computer's SSH server.

## Keep sessions running with Host

Nimote Connect also installs NimoteHost. With Host, managed terminals, tasks, and compatible Agent sessions keep running on the computer after the client disconnects. Reconnect to review output and respond to approvals. Host sessions require Pro. If you also need a private network for several services, see [Nimote Connect vs Tailscale](/blog/nimote-connect-vs-tailscale) before choosing a route.

<div class="seo-cta">
  <p><strong>Set up Nimote Connect</strong></p>
  <p class="seo-cta-actions">
    <a href="/docs/connect" class="home-page-btn primary">Setup guide</a>
    <a href="/download" class="home-page-btn secondary">Download NimoteCode</a>
    <a href="/pro" class="home-page-btn tertiary">Free and Pro</a>
  </p>
</div>
