---
title: NimoteCode をダウンロード | Android・iOS 向けモバイル IDE
description: NimoteCode のモバイル AI 開発ワークスペースをダウンロード。Android、iPhone、iPad でローカルまたは SSH プロジェクトを編集、実行、確認できます。
lastUpdated: "2026-12-02"
---

<DownloadPage />

## 適切なセットアップを選ぶ

現在の安定版は **NimoteCode 2.5.0**（2026 年 11 月 29 日公開）です。モバイルアプリを導入し、プロジェクトとコマンドラインツールをどこで動かすか選びます。

| プラットフォーム | 最小要件 | 端末上でできること |
| --- | --- | --- |
| Android | Android 7.0 以降 | ローカル編集。Local Linux は Android 8+ の 64-bit ARM64 / x86_64 が必要 |
| iPhone | iOS 15.6 以降 | ローカルファイル編集と NimoteCode UI |
| iPad | iPadOS 15.6 以降 | ローカルファイル編集とタブレット UI |

端末内ファイルの編集だけなら PC は不要です。対応 Android 端末では root なしで Ubuntu ベースの Local Linux も利用できます。iPhone / iPad には Local Linux はありません。プロジェクトのコマンド実行には Android Local Linux、または SSH で接続する PC / サーバーが必要です。

| 接続 | 向いている用途 | 前提 |
| --- | --- | --- |
| Local | プロジェクトが端末内にある | PC 不要。ローカルフォルダーだけでは Linux ツールチェーンは提供されない |
| 直接 SSH / 個人 Tailscale | 到達可能な開発ホストがある | SSH サーバーと自分のネットワーク設定。Free で利用可能 |
| Nimote Connect | 公開 IP、ポート転送、別 VPN を使いたくない | PC に Nimote Connect と SSH。管理経路は Pro |

## Free、Pro、体験版、AI 料金

Free にはローカル/SSH、基本 Git、同時 2 ターミナル、基本 LSP/デバッグ、基本 Android Local Linux、AI Chat、1 日 10 回の内蔵 Agent タスクが含まれます。Pro は高度な Git/GitHub、追加ターミナル、Host、Nimote Connect 管理経路、Docker、高度な言語/デバッガーツール、無制限の内蔵 Agent タスクを追加します。詳細は [Free と Pro](/ja/pro) を参照してください。プラン、地域価格、体験資格はアプリに表示されます。対象アカウントは **14 日間の Pro 体験**を利用でき、有効な Pro 権限がなければ終了後に Free へ戻ります。

AI は BYOK です。自分のプロバイダー認証情報、または到達可能な Ollama などの互換エンドポイントを設定します。モデル料金は別で、モデルクレジットや端末内 AI モデルは含まれません。

[2.5.0 リリースノート](/ja/releases/2.5.0)、[全リリース](/ja/releases/)、[公式 GitHub 資産とチェックサム](https://github.com/mobiledevloperlab/nimotecode/releases/tag/v2.5.0)を確認できます。

<div class="download-page">
<section style="margin-top: var(--nimote-space-10)">
  <div class="download-page__section-heading">
    <div><h2>デスクトップ版</h2><p>接続したい PC に Nimote Connect を導入します。NimoteHost も含まれます。</p></div>
    <a class="download-page__releases" href="/ja/docs/connect">セットアップガイド <span aria-hidden="true">↗</span></a>
  </div>
  <div class="download-page__platforms" style="grid-template-columns: 1fr">
    <a class="download-page__platform" href="https://github.com/mobiledevloperlab/nimote-connect/releases" target="_blank" rel="noopener noreferrer">
      <span><strong>Nimote Connect</strong><span>macOS · Linux · Windows · CLI nimoteconn</span></span>
      <svg class="download-page__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5" /></svg>
    </a>
  </div>
  <p class="download-page__note">インストールは無料です。管理経路の利用には Android と iOS で Pro が必要です。直接 SSH と個人用 Tailscale は無料です。</p>
</section>
</div>
