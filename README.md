# PWAスターターキット

GitHub Pagesにそのまま置いて試せる最小構成です。

1. GitHubでPublicリポジトリを作る
2. このフォルダの中身を、リポジトリのルートに置く（`index.html` がルートにあること）
3. Settings → Pages → Deploy from a branch → `main` / `/ (root)` を選ぶ
4. 表示された公開URLをスマホで開き、ホーム画面に追加できるか確認する
5. 公開URLからQRコードを作る

アプリ名を変えるときは `index.html` のタイトルと見出し、`manifest.webmanifest` の `name` / `short_name` を合わせて変更してください。更新時は `sw.js` の `CACHE_NAME` の番号を上げてください。
