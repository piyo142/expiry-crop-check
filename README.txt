新規リポジトリ用：原材料使用期限検品 PWA v1

1. ZIPを「すべて展開」してください。
2. GitHub Desktop → File → New repository で新しいリポジトリを作成します。
   例: expiry-crop-check （以前の expiry-ocr は変更しません）
3. Repository → Show in Explorer で新リポジトリのフォルダーを開きます。
4. 展開した中身（index.html、app.js、sw.js、master.csv、master-search.js、manifest.webmanifest、vendorフォルダー）を新リポジトリの直下へコピーします。
   ZIPファイル自体や親フォルダーだけをコピーしないでください。
5. GitHub Desktopで Commit to main → Publish repository。
6. GitHubの新リポジトリ Settings → Pages → Deploy from a branch → main / (root) → Save。
7. PagesのURLをiPad Safariで開き、マスタ件数、検索、画像選択、OCR、保存、CSVを確認します。
8. Wi-Fi接続中に初回表示を完了し、オフラインでも再起動して動くか検証してください。

注意：GitHub Pagesは公開サイトです。master.csvに社内秘密情報がある場合はアップロードしないでください。GitHub Pagesの公開範囲はリポジトリのprivate設定だけでは保証されません。
OCRは切り出した数字に英語認識モデルを使用します。日本語の原材料名はマスタの手動検索で選択します。数字が読めない場合は手入力してください。
検品ルールは仮設定（残り3日以内＝期限間近）。運用前に責任者が判定基準を確認してください。
端末内履歴はSafariのデータ削除で失われる場合があります。毎日CSVバックアップしてください。
このZIPはコード構成の検査までで、iPad実機のOCR精度やSafari動作は未検証です。
