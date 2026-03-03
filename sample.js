const WATCH_FROM = "example@example.com"; // 監視する送信者メールアドレス
const SLACK_WEBHOOK_URL = "https://hooks.slack.com/services/XXX/YYY/ZZZ"; // WebhookURL
const LABEL_NAME = "slack-forwarded"; // 処理済みラベル名（自動作成されます）

function forwardToSlack() {
  // 未読かつ指定送信者のメールを検索
  const query = `from:${WATCH_FROM} is:unread`;
  const threads = GmailApp.search(query);

  // 処理済みラベルを取得 or 作成
  let label = GmailApp.getUserLabelByName(LABEL_NAME);
  if (!label) label = GmailApp.createLabel(LABEL_NAME);

  for (const thread of threads) {
    const messages = thread.getMessages();
    for (const message of messages) {
      if (!message.isUnread()) continue;

      const subject = message.getSubject();
      const from = message.getFrom();
      const date = message.getDate().toLocaleString("ja-JP");
      const body = message.getPlainBody().slice(0, 500); // 最初の500文字

      const text = `📧 *新着メール*\n*From:* ${from}\n*件名:* ${subject}\n*日時:* ${date}\n\n${body}`;

      // Slackに送信
      UrlFetchApp.fetch(SLACK_WEBHOOK_URL, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify({ text }),
      });

      // 既読にして処理済みラベルを付与
      message.markRead();
      thread.addLabel(label);
    }
  }
}