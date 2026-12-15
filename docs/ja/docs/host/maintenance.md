---
title: "サービス状態と更新 | Host サービス"
description: "Nimote Connect のサービス確認と同梱 Host サービスの更新方法。"
---

# サービス状態と更新

Nimote Connect をインストールした PC で、同じユーザーアカウントから実行します。CLI の場所は macOS / Linux では `~/.local/bin/nimoteconn`、Windows では `%LOCALAPPDATA%\NimoteConnect\nimoteconn.exe` です。

```sh
~/.local/bin/nimoteconn status
~/.local/bin/nimoteconn host status
```

Windows PowerShell の場合：

```powershell
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" status
& "$env:LOCALAPPDATA\NimoteConnect\nimoteconn.exe" host status
```

1 つ目は Connect サービス、2 つ目は同梱の Host サービスを確認します。CLI が `PATH` にあれば、絶対パスの代わりに `nimoteconn` を使えます。

## Nimote Connect を更新する

更新前に実行中の Host 作業を終了してください。対応する macOS / Linux PC では NimoteCode の Nimote Connect 更新機能を使います。手動での導入や削除は [Nimote Connect ガイド](/ja/docs/connect)に従い、導入時と同じアカウントで行ってください。

[Nimote Connect Releases](https://github.com/mobiledevloperlab/nimote-connect/releases) · [Host サービスの概要](/ja/docs/host)
