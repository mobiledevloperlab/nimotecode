---
title: "Nimote Connect の Host セッション | NimoteCode"
description: "Nimote Connect が導入する Host サービスを SSH 経由で使い、対応するターミナル、タスク、Agent セッションを継続します。"
---

# Nimote Connect の Host セッション

macOS と Linux の対応パッケージは、ユーザー単位で 2 つのサービスを導入します。Connect はデバイス連携と任意の公開通信を担当し、Host はセッションと GitHub Issue ワークフローを担当します。現在公開されている Windows パッケージは `nimoteconn` CLI です。デスクトップ GUI はリリースに明記された場合のみ含まれます。

## Connect と Host の役割

NimoteCode は SSH でコンピューターを認証し、リモートワークスペースに接続します。Nimote Connect は、連携済み PC の SSH サーバーへの任意のネットワーク経路を提供します。同梱の Host サービスは認証済み SSH 接続経由で使い、スマートフォン切断後も対応するターミナル、タスク、Agent セッションを継続できます。

| 目的 | 使用するもの |
| --- | --- |
| SSH サーバーまたは自分の Tailscale に接続 | SSH。Nimote Connect は任意 |
| **Connect / Tailscale** から連携済み PC を選択 | デバイス連携とリモートアクセスを有効にした Nimote Connect |
| ファイル閲覧、IDE、通常の SSH ターミナル | 認証済み SSH 接続。Host は不要 |
| 切断後に管理セッションを再開 | Nimote Connect が導入する Host サービスと互換性のある利用権限 |

Nimote Connect をインストールしても、管理ネットワーク経路を使う必要はありません。既存の SSH 経路を使いながら Host サービスだけを導入・管理できます。直接 SSH と個人用 Tailscale は無料です。Android と iOS で管理公開経路およびアプリ内 Host セッションを利用するには Pro が必要です。

## インストールと接続

[Nimote Connect をインストール](/ja/docs/connect) · [Host の導入ガイド](/ja/docs/host/getting-started) · [パッケージの互換性](/ja/docs/host/compatibility)

プロジェクトがある PC に OS と CPU に合った Nimote Connect を導入します。対応する macOS / Linux では、NimoteCode から SSH 経由で導入・更新できます。Windows では公開 CLI パッケージと PowerShell インストーラーを使います。管理中の作業がある間は、PC、SSH、Host サービスを稼働させてください。

`nimoteconn` CLI で Connect と Host の状態を確認し、診断情報を作成できます。Host コマンドは `nimoteconn host` 経由で実行します。デスクトップ GUI の有無はリリースパッケージによって異なります。Agent とタスクの選択肢は Host のバージョン、設定済みツール、アカウント権限に依存します。

## Host モードでできること

Host モードでは、対応するターミナルや Agent セッションの再開、タスクの進捗と承認の確認、利用可能な検証結果の表示ができます。Host は PC 上の既存プロジェクトとツールを使います。サービスまたは OS を再起動しても、以前のプロセスは自動復元されません。

一部の機能はインストール済み Nimote Connect パッケージ、互換 Host プロトコル、設定済み Agent ツール、Pro 権限に依存します。通常の SSH ワークスペース、ファイルアクセス、ターミナルに Host は必要ありません。
