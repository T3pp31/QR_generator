# QRコード生成アプリ

テキストやURLを入力してQRコードを生成・ダウンロードできるWebアプリです。

## 機能

- テキスト / URL からQRコードを生成
- QRコードのサイズ変更（小・中・大）
- 前景色・背景色のカスタマイズ
- PNG画像としてダウンロード
- レスポンシブデザイン（モバイル対応）

## 使い方

1. テキストまたはURLを入力
2. サイズや色を好みに設定
3. 「生成」ボタンをクリック
4. 「画像をダウンロード」でPNG保存

## デプロイ

GitHub Pagesで公開できます。

1. リポジトリの **Settings** → **Pages** を開く
2. **Source** を **GitHub Actions** に設定
3. `main` ブランチへのプッシュで自動デプロイされ、`https://<ユーザー名>.github.io/QR_generator/` で公開されます

## 技術スタック

- HTML / CSS / JavaScript（バニラ）
- [qrcode-generator](https://github.com/niclas/qrcode-generator)（CDN経由）