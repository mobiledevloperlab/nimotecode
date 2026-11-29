---
title: NimoteCode の機能 | モバイル開発ワークスペース
description: プロジェクトをスマートフォンで開き、開発用コンピューターに接続。編集、コマンド実行、Git の変更確認を同じワークスペースで行う方法と、SSH、Docker、Pro の利用条件を紹介します。
---

<ProductFeatures>

<div class="product-reference">

<details>
<summary>2.5.0 の新機能</summary>

NimoteCode 2.5.0 では、[個人用 Tailscale でペアリング済みの PC に接続](/ja/docs/ssh#paired-computers)するか [Pro の Nimote Connect 経路](/ja/docs/connect)を利用でき、[tmux で SSH ターミナルを再開](/ja/docs/terminal#persistent-ssh-terminal)、[SSH で NimoteHost をセットアップ](/ja/docs/host/getting-started#install-over-ssh)もできます。

[2.5.0 の新機能](/ja/releases/2.5.0)

</details>

<details>
<summary>検索・言語サービス・デバッグ</summary>

- [プロジェクト検索](/ja/docs/search)：SSH ワークスペースのファイル内容を検索。大文字小文字の区別と正規表現に対応します。
- [言語サービス](/ja/docs/lsp)：ワークスペースの実行先に対応言語サーバーを導入・設定し、診断、シンボル移動、コードアクションを利用します。
- [デバッグ](/ja/docs/debug)：設定済みのデバッグアダプターでブレークポイント、コールスタック、変数、ウォッチ式を確認します。

</details>

<details>
<summary>GitHub・タスク・プラグイン</summary>

- [GitHub](/ja/docs/source-control)：端末、Local Linux、SSH ホストへクローンし、アカウント権限に応じて Issue、PR、レビュー、チェック、ワークフローを操作します。
- [タスク](/ja/docs/tasks)：名前付きコマンドを保存し、SSH または Local Linux のプロジェクトディレクトリで実行します。
- [プラグイン](/ja/docs/plugins)：フォーム、ワークスペースデータ、ファイル操作、HTTP リクエスト、スクリプトを使うパネルを作成します。ファイル・ネットワーク・実行操作には確認が必要です。

</details>

<details>
<summary>モデルプロバイダーと外部ツール</summary>

- [モデル設定](/ja/docs/configuration)：プロバイダー、モデル、認証情報を設定します。プロバイダーのアカウントとモデル利用料は NimoteCode とは別です。
- [外部 ACP Agent](/ja/docs/ai)：対応する環境で個別設定した Agent を実行します。認証情報、ツール権限、実行ポリシーは各ランタイムが管理します。
- [MCP サーバー](/ja/docs/ai)：stdio または Streamable HTTP でツールを接続します。stdio サーバーの起動と MCP ツールの呼び出しには承認が必要です。

</details>

<details>
<summary>機能の利用権限</summary>

利用できる機能はアプリで確認できます。Free には基本 Git、最大 2 つのアクティブターミナル、1 日 10 回の内蔵 Agent タスク、リモート内容検索、基本 LSP とデバッグ、基本のローカル Linux が含まれます。Pro では高度な Git と GitHub のワークフロー、無制限の Agent タスク、ターミナル内 AI、3 つ以上のターミナル、Host、Nimote Connect の管理公開経路、Docker、高度な言語・デバッグ操作、SSH 一括転送、ローカル Linux の開発ツール管理を利用できます。

利用権限と復元は[アカウントとサブスクリプション](/ja/docs/account-subscription)、[無料版と Pro](/ja/pro)の比較も参照してください。

</details>

</div>

</ProductFeatures>
