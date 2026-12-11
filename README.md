# tcmf-meta-lab
The Crew Motorfest Personal Meta Database

## リリース

公開内容を確定したら、リポジトリ直下で `node prepare-release.mjs <バージョン>` を実行する。
バージョン表記、アセット URL、Service Worker の検証用ハッシュが更新される。生成された差分もリリースに含める。

## 共通車両画像

`car-images.json` に車両 ID、画像の仕様、画像ファイル、原作者、元画像、ライセンス、加工内容を記録する。別仕様にベース車両のファイルを使う場合は、代表画像の注記も記録する。
`assets/cars/` の WebP は各元画像のライセンスに従う。表示用に縮小・形式変換し、一部をトリミングしている。
