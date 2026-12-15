---
title: "Host セッション用 Nimote Connect の導入 | NimoteCode"
description: "Nimote Connect を導入し、SSH 経由で同梱の Host サービスを使ってリモートセッションを管理します。"
---

# Host セッション用 Nimote Connect の導入

Nimote Connect パッケージには `nimoteconn` CLI と Connect / Host サービスが含まれます。Connect はデバイス連携と任意の公開通信を担当し、Host サービスは認証済み SSH 接続経由で管理セッションを提供します。Android と iOS で管理公開経路とアプリ内 Host セッションを使うには Pro が必要です。

## NimoteCode から導入 {#install-over-ssh}

NimoteCode の **Machines** を開き、PC の SSH 接続を選択して **Host** を開きます。**Install Nimote Connect** を選んでください。対応する 64-bit macOS / Linux では、ウィザードが適切なパッケージを取得・検証して SSH 経由で導入し、後から更新できます。プロジェクトにアクセスできる SSH アカウントを使い、管理中は PC と SSH サービスを稼働させてください。

## 手動で導入 {#host-install}

[Nimote Connect リリース](https://github.com/mobiledevloperlab/nimote-connect/releases)から OS に合うアーカイブと SHA-256 ファイルをダウンロードし、展開前に検証します。SSH と同じ OS ユーザーで、macOS / Linux は `./install.sh`、Windows PowerShell は `.\install.ps1` を実行してください。現在公開中の Windows パッケージは CLI のみで、デスクトップ GUI の有無はリリースパッケージによって異なります。

`nimoteconn host status` で Host 状態を確認し、`nimoteconn doctor` で診断情報を作成します。利用可能な Host 操作はインストール済みパッケージ、設定済みツール、アカウント権限に依存します。

[Host セッション](/ja/docs/host) · [パッケージの互換性](/ja/docs/host/compatibility) · [Nimote Connect の設定](/ja/docs/connect)
