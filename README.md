# shintar0-gas-gmail-slack-forwarder

GmailをWebhookを介してSlackに転送するGAS

## Usage

### 1. Slack Webhook URLを取得

Incomming WebhookからURLを取得。

### 2. Google Apps Scriptにコードを貼る

sample.jsを修正して貼り付け

保存するときはWEBアプリ

### 3. 定期実行トリガーを設定

1. Apps Scriptの左メニュー「トリガー（時計アイコン）」をクリック
1. 「トリガーを追加」
1. 以下のように設定：
    - 実行する関数：forwardToSlack
    - イベントのソース：時間主導型
    - 種類：分タイマー
    - 間隔：1分おき（または5分おき）
1. 保存（Googleアカウントの許可を求められたら承認）

