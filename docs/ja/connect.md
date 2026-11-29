---
title: "Nimote Connect：公開ポートなしの SSH | NimoteCode"
description: "Nimote Connect の管理経路で、公衆 IP、ポート転送、別途 VPN なしにペアリング済み PC へ SSH 接続。インストールは無料、Android と iOS の管理経路は Pro が必要です。"
lastUpdated: "2026-11-28"
pageClass: "seo-product-guide"
---

# 公開ポートを開かずに、自分の PC へ接続する

Nimote Connect は NimoteCode のデスクトップ版コンパニオンです。接続したい PC に導入してアカウントとペアリングし、NimoteCode でその PC を選びます。管理経路は公衆 IP、ポート転送、別途 VPN なしで SSH トラフィックを届けます。

```
スマートフォン（NimoteCode）
  → Nimote Connect 管理経路
  → ペアリング済み PC（SSH サーバー）
```

## 無料で使えるもの、Pro が必要なもの

| 機能 | 無料版 | Pro |
| --- | --- | --- |
| 到達可能なアドレスへの直接 SSH | はい | はい |
| 個人用 Tailscale | はい | はい |
| Nimote Connect 管理経路 | いいえ | はい（Android と iOS） |
| NimoteHost セッション | いいえ | はい |

Nimote Connect のインストールは無料です。管理経路とアプリ内 Host セッションには Pro が必要です。直接 SSH と個人用 Tailscale は無料です。

## 3 ステップで設定

1. PC に macOS、Linux、Windows 版の Nimote Connect を導入します。パッケージには `nimoteconn` CLI と NimoteHost サービスが含まれます。
2. PC を Nimote アカウントとペアリングし、GUI または CLI で公開アクセスを有効にします。
3. NimoteCode の **開発マシン -> Connect / Tailscale** でペアリング済み PC を選び、その PC の SSH アカウントでサインインします。初回接続ではホスト鍵を確認してください。

Windows 版は現在 CLI のみです。[セットアップガイド](/ja/docs/connect)でパッケージ選択、チェックサム、インストール、更新、削除を確認できます。

## 自分で管理できること

- 管理経路は PC に公衆 SSH の受信ポートを開きません。
- ログインには引き続き SSH 認証とホスト鍵の確認が必要です。
- いつでも公開アクセスを無効化でき、`nimoteconn logout` でペアリングを解除できます。
- Host API はループバックのみで待ち受け、Host の認証情報は PC に留まります。
- Nimote Connect は汎用 VPN ではありません。ペアリング済み PC の SSH サーバーへの経路を提供します。

## Host でセッションを継続する

Nimote Connect は NimoteHost も導入します。Host を使うと、管理ターミナル、タスク、対応 Agent セッションがクライアント切断後も PC 上で動作し続けます。再接続して出力を確認し、承認に応答できます。Host セッションには Pro が必要です。

<div class="seo-cta">
  <p><strong>Nimote Connect を設定する</strong></p>
  <p class="seo-cta-actions">
    <a href="/ja/docs/connect" class="home-page-btn primary">セットアップガイド</a>
    <a href="/ja/download" class="home-page-btn secondary">NimoteCode をダウンロード</a>
    <a href="/ja/pro" class="home-page-btn tertiary">無料版と Pro</a>
  </p>
</div>
