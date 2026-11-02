# Xserver公開とGoogle接続の設定

## 最初に決める公開URL

独立したサブドメイン（例：`https://monthend.example.com/`）を推奨します。WordPress本体のプラグインやJavaScriptの影響から分離できます。既存ドメインのサブディレクトリでも動作します。以下のexample.comは例で、実際のドメインに置き換えます。

## ICS機能を公開する

1. Xserverで公開先ドメインまたはサブドメインを設定し、無料独自SSLを有効化します。
2. `public/`の中身を、その公開フォルダーにアップロードします。`public`というフォルダーを余分に挟む必要はありません。READMEやtestsは公開しません。
3. `config.js`の`operatorName`と`contactUrl`を設定します。問い合わせ先は実在するHTTPSページかmailto:を使います。
4. `https://公開先/`を開き、作成、ICS確認、使い方が表示されることを確認します。
5. HTTPからHTTPSへの転送を設定します。既存の.htaccessを無断で置き換えず、Xserverのドメイン設定のHTTPS転送を利用してください。

GoogleクライアントIDが空でもICS機能は動作し、Google接続は未設定と案内します。

## Google Cloud側の準備（運営者が一度行う）

1. Google Cloud Consoleでこのアプリ用のプロジェクトを作成・選択します。
2. Google Calendar APIを有効にします。
3. Google Auth Platformでブランド情報・対象（外部）・連絡先を設定します。
4. アプリのホームページを公開トップURL、プライバシーポリシーを`https://公開先/privacy.html`に設定します。ドメイン所有確認と、実際の運営者情報を整えます。
5. データアクセスには次のスコープを設定します。
   - `https://www.googleapis.com/auth/calendar.calendarlist.readonly`
   - `https://www.googleapis.com/auth/calendar.events`
6. OAuthクライアントを「ウェブアプリケーション」として作成します。
7. 「承認済みのJavaScript生成元」に公開先の**オリジン**を登録します。例：`https://monthend.example.com`。パスや末尾のスラッシュは含めません。このアプリはポップアップ型トークンモデルで、独自のリダイレクト受取ページは実装していません。
8. クライアントIDを`public/config.js`の`googleClientId`へ貼り付け、アップロードします。クライアントIDは公開情報です。クライアントシークレット、パスワード、アクセストークンはファイルに書かないでください。
9. テスト公開中はGoogle側にテストユーザーを登録し、そのユーザーで操作を確認します。
10. 不特定多数へのGoogle連携公開に向け、Googleの審査を申請します。権限の必要性の説明、動作動画、ドメイン所有確認等が求められます。承認完了はコードの完成とは別です。

`calendar.events`は既存予定の検索・編集・削除に使います。このアプリで新規作成したカレンダーだけの権限では、既存の月末予定を管理できません。Googleが求める最小権限の説明にも、この用途を記載してください。

## 動作確認

専用のテストカレンダーを作って確認してください。

- 終日、午前0時台の日本時間、月末当日、1日前、2か月周期を直接登録
- Googleカレンダーの翌月以降の日付・時刻を確認
- ICS作成 → このアプリで内容確認 → Googleのインポート画面で取り込み
- このアプリで検索し、ICSから取り込んだシリーズが見つかることを確認
- 全体編集、個別回編集、個別回削除、全体削除
- 読み取り専用カレンダーでは編集・削除できないこと
- 別タブで変更してから古い画面で保存すると同時更新エラーになること
- 期限切れ時の再接続、権限を拒否した場合の案内
- スマホのGoogleポップアップとダウンロード挙動

接続エラー時は、クライアントID、JavaScript生成元、API有効化、テストユーザー、同意したスコープを確認してください。

## データ・セキュリティ

サーバーには静的ファイルのみ置きます。ブラウザーからGoogle APIへ直接通信し、トークンはメモリーにのみ保持します。Googleの認証コード等を独自サーバーで交換する処理はありません。ページを閉じた状態でGoogleにアクセスするバックグラウンド処理もありません。

変更操作には確認画面と送信中ロックを設け、PATCH/DELETEにはIf-Matchを付けています。新規作成には重複防止用IDを使用し、送信後の通信失敗時は自動再送しません。通信失敗時は結果確認を先に行ってください。

サイトはHTTPSで配信し、第三者の広告スクリプトを不用意に追加しないでください。CSPやCOOPをサーバーで設定する場合はGoogle Identity Servicesの公式要件に合わせてください。厳しすぎるCOOPは認証ポップアップを妨げることがあります。

## 参照したURL

|  |  |
|-|-|
| [Google：認証設定](https://developers.google.com/identity/oauth2/web/guides/get-google-api-clientid) | `https://developers.google.com/identity/oauth2/web/guides/get-google-api-clientid` |
| [Google：トークンモデル](https://developers.google.com/identity/oauth2/web/guides/use-token-model) | `https://developers.google.com/identity/oauth2/web/guides/use-token-model` |
| [Google Calendar API：権限](https://developers.google.com/workspace/calendar/api/auth) | `https://developers.google.com/workspace/calendar/api/auth` |
| [Google：公開アプリの審査](https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification) | `https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification` |
| [Google：カレンダーへのインポート](https://support.google.com/calendar/answer/37118?hl=ja) | `https://support.google.com/calendar/answer/37118?hl=ja` |
| [Xserver：常時SSL化](https://www.xserver.ne.jp/manual/man_server_fullssl.php) | `https://www.xserver.ne.jp/manual/man_server_fullssl.php` |
