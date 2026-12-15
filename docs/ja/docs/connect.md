---
title: "Nimote Connect のダウンロードとインストール"
description: "Nimote Connect の対応パッケージ、セットアップ、CLI 操作、更新方法。"
---

# Nimote Connect のセットアップ

Nimote Connect は、パソコンの SSH サーバーへの管理されたネットワーク経路を提供します。NimoteCode の **Connect / Tailscale** 一覧で、この管理経路からペアリング済みのパソコンを選ぶときにインストールします。既存の SSH アドレス（個人用 Tailscale IP や MagicDNS 名を含む）に接続できる場合は、Connect なしで直接 SSH を利用できます。Host サービスは独立して動作し、認証済みの SSH 接続を通じて高度な機能を提供します。

Android と iOS で管理された Connect 経路からペアリング済み PC を選ぶには Pro が必要です。デスクトップ版のインストールは無料です。直接 SSH と個人用 Tailscale には Connect も Pro も不要です。

| 必要なこと | 方法 | Pro |
| --- | --- | --- |
| すでに到達できる PC へスマートフォンから SSH する | 直接 SSH | 無料 |
| 自分の tailnet でネットワークを越えて PC に接続する | 個人用 Tailscale | 無料 |
| パブリック IP、ポート転送、別途 VPN なしでペアリング済み PC に接続する | Nimote Connect 管理経路 | Android と iOS で Pro |
| 切断後もターミナル、タスク、Agent セッションを継続する | Host サービス | Pro |


NimoteCode の公開ネットワーク経由のデバイス接続には、接続先 PC への Nimote Connect のインストール、アカウントとのペアリング、公開接続の有効化が必要です。既存の SSH アドレスや個人用 Tailscale アドレスへの直接 SSH 接続には不要です。

Connect は PC の SSH サーバーまでの通信経路です。接続後はリモートワークスペース、ファイル、SSH ターミナルを利用できます。Host セッションは永続タスクや Agent セッションのための別の任意機能で、公開 SSH やターミナルの前提ではありません。現在の商用パッケージには Host も同梱されています。

| 機能 | Connect | Host |
| --- | --- | --- |
| 役割 | ペアリング済み Nimote 経路から PC の SSH サーバーへ到達 | PC 上でターミナル、タスク、対応 Agent を継続 |
| 直接 SSH / 自分の Tailscale に必要 | 不要 | 不要 |
| Connect のペアリング済み PC 選択に必要 | 必要 | 不要 |
| 管理対象 Host セッションに必要 | パッケージには含まれるが、既存 SSH 経路があれば Connect 経路は任意 | 必要 |

パッケージをインストールしても Connect の管理経路の利用は強制されません。既存の SSH 経路から同梱 Host を使用できます。概念は [Host セッション](/ja/docs/host)、アプリからの導入は [Host 向け Connect のインストール](/ja/docs/host/getting-started)を参照してください。

<ConnectDownload />

Nimote Connect は OpenSSH 経由でパソコンに接続します。開始前に、パソコンにサインイン済みで、OpenSSH Server が動作し、同じアカウントで NimoteCode からサインインできることを確認してください。

[Nimote Connect のリリースページ](https://github.com/mobiledevloperlab/nimote-connect/releases)では macOS、Linux、Windows の arm64／amd64 向けに Connect と Host を含む安定版 CLI を配布しています。同じリリースのパッケージと `.sha256` ファイルを使用してください。Apple silicon は `darwin-arm64`、Intel Mac は `darwin-amd64`、Linux x86_64 は `linux-amd64`、Linux aarch64 は `linux-arm64`、Windows x64 は `windows-amd64`、Windows ARM は `windows-arm64` を選びます。現在の公開版は CLI パッケージです。

対応する macOS・Linux では、まず NimoteCode で SSH 接続し、**マシン → Host → Nimote Connect をインストール** を選びます。ウィザードが nimotecode.com からリリース一覧を読み込み、GitHub からパッケージを取得して検証します。Windows やウィザードが使えない場合は以下の手順で手動導入します。

macOS は `shasum -a 256 -c nimote-connect-*-darwin-*.tar.gz.sha256`、Linux は `sha256sum -c nimote-connect-*-linux-*.tar.gz.sha256` で `OK` を確認してから展開します。Windows は PowerShell の `Get-FileHash .\nimote-connect-*-windows-*.zip -Algorithm SHA256` の値を `.sha256` の先頭の値と比較してください。

macOS / Linux では展開先で通常のデスクトップユーザーとして `./install.sh` を実行します。Windows PowerShell では `.\install.ps1` を実行します。PC で OpenSSH を起動し、ペアリングを承認してから `~/.local/bin/nimoteconn remote-access enable` を実行します。NimoteConn デスクトップ GUI が明記されたパッケージの場合のみ、macOS では `~/Applications/NimoteConn.app`、Linux では `~/.local/bin/nimoteconn gui --connect` を利用できます。

CLI の主な操作は `nimoteconn status`（Connect）、`nimoteconn host status`（Host）、`nimoteconn remote-access status`（公開接続）、`nimoteconn remote-access disable`（無効化）、`nimoteconn doctor`（診断）、`nimoteconn restart`（再起動）、`nimoteconn logout`（ペアリング解除）です。Windows PowerShell では `nimoteconn` を `& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe"` に置き換えてください。`remote-access status` が準備完了または登録済みを示したら NimoteCode の **Connect / Tailscale** から選択します。

更新時は新しい同一プラットフォームのパッケージを検証し、元のユーザーでインストーラーを再実行します。実行中の Host タスクを先に終了してください。既存のペアリングには macOS / Linux で `./install.sh --skip-login`、Windows で `.\install.ps1 -SkipLogin` を使用できます。[英語の手順とコマンド表](/docs/connect)も参照してください。
