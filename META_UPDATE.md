# メタデータ更新手順書

「メタ情報を更新して」の依頼で、情報源の調査から承認依頼まで行う。公開は、変更内容を提示した上でユーザーの明示的な承認を受けてから行う。対象は TCMF META LAB の共通カタログと共通車両画像。Ver.0.6.2 では共通車両は171台、画像は156台分で、以後の比較には毎回公開中の版を使う。

## 1. 公開中の版を基準にする

- `git status --short --branch` で作業ツリーを確認し、既存の変更を保全する。
- `origin/main` の取得状況と GitHub Pages の公開コミット・バージョンを確認する。公開とブランチの先頭にずれがある場合は、公開済みのコミットを調査の比較元として記録する。リリースを作るときはリモートの差分も確認し、他の変更を取り込んだ状態で検証する。
- 比較元のコミット、`meta-data.json` のシーズン、車両数、分類別件数、`car-images.json` の収録数を控える。後の差分確認は車両名より固定 ID を基準に行う。

## 2. 情報源を調査する

1. Ubisoft の公式ニュースから最新パッチと更新履歴を確認する。公式の公開日、適用日、シーズン、車両追加、車種・仕様、バランス調整を記録する。パッチノートだけでコミュニティ評価を推定しない。[Ubisoft The Crew Motorfest 公式ニュース](https://www.ubisoft.com/en-us/game/the-crew/motorfest/news-updates)
2. 既存の Steam ガイドと、より新しい評価が公開されていればその出典を確認する。ページの更新日と、本文で対象リストに付けられた評価日を区別する。ガイドの対象モード、シーズン、パッチを確認する。[Steam コミュニティの既存ガイド](https://steamcommunity.com/sharedfiles/filedetails/?id=3720150033)
3. Game Scout の総合ガイドと関連するカテゴリー別記事を確認する。記事の集約順位と、再掲された各評価元を区別する。同じ評価を再掲する複数のページは独立した根拠として数えない。[Game Scout の総合ガイド](https://game-scout.app/articles/game-tips/the-crew-motorfest/best-cars)
4. OGHub の対象車両、ゲームモード、評価ラベルを確認する。掲載日しか分からない場合は掲載日として記録する。公開ページで評価が表示されない場合は、利用可能な公開ページや別の公開出典で照合し、取得できなかった内容を記録する。[OGHub のメタ一覧](https://www.oghub.fr/en/game/the-crew/motorfest/pro-settings/metas)
5. 調査メモに、URL、実際に確認した日、原文の評価、評価日、対象車両と仕様、カテゴリー、用途、採否を残す。取得できないものは、ページの取得失敗、表示に必要なデータの取得失敗、評価日不明、該当車両の記載なしなど、判明した事実を区別する。アクセスできない出典があっても、確認できた範囲の作業は進める。

### 根拠の扱い

- 車種の追加やバランス調整の事実は公式情報を優先する。メタ分類は、該当パッチ・シーズン・用途でのコミュニティ評価を根拠にする。条件に合う評価同士では、評価日、一次資料か再掲か、評価の対象を比較する。
- 評価が割れている場合は出典ごとの評価を残し、全体の分類を選んだ理由を差分報告に記す。用途限定の評価は条件を保ち、別モードの評価を全般的な評価に置き換えない。
- パッチ適用後の再評価を確認できない場合は、確認済みの旧評価を評価日付きで保持し、新パッチでの評価が未確認であることを報告する。出典を取得できなかったことだけを理由に、既存の評価を削除・降格・更新しない。
- ゲーム内の収録を確認した新車両に有効な評価がなければ、共通分類を `UNVERIFIED` とする。車両の収録、分類、数値に不明点があれば、確認できた事実の範囲で記載する。

## 3. 既存カタログとの差分を作る

`meta-data.json` の `schemaVersion: 2` と `data.js` の `decodeCatalog` に合わせて編集する。

| 対象 | 更新方法 |
|---|---|
| `vehicles[].id` | 公開済み ID は改名や評価変更があっても維持する。新規車両は小文字の英数字とハイフンによる一意の ID を付ける。既存 ID を別の車両に割り当てない。 |
| `name`、`category`、`aliases` | 公式の車名・仕様を確認し、同じ車両の旧名や表記ゆれは別名で残す。通常版、特別仕様、競技仕様を統合しない。同一カテゴリー内で、正規化した車名や別名が別の ID に重複しないことを確認する。カテゴリーを追加する必要がある場合は、アプリ側の対応を別途検討する。 |
| `classification`、`feature`、`use`、`season` | 現行の共通分類とその根拠を記録する。分類は `META`、`META HUNTER`、`TOP TIER`、`SITUATIONAL`、`UNVERIFIED` のいずれか。あり得る用途や推測した性能値を事実として記載しない。 |
| `assessments[]` | 評価元ごとに `sourceId`、原文の `rating`、対応する `classification`、`ratedAt` を記録する。必要に応じて `evaluator`、`listedName`、`use` を記録する。対応する分類を確認できなければ `classification` は `null` とする。新しい評価を追加し、旧評価を日付と出典名で識別できるようにする。旧シーズンの評価は出典名や評価者の表記に対象シーズンを残す。 |
| `sources` と各日付 | `sources[sourceId]` の `name`、`url`、`checkedAt` に出典名、URL、実際に確認した日を記録する。同じ URL の別の版を保存する場合は、旧評価を参照する出典 ID を残し、新しい版に新しい ID を付ける。評価日は `ratedAt` に `YYYY-MM-DD` または分かる粒度の `YYYY-MM` で記録し、不明なら `null`。明示された掲載日は `listedAt`、確認日は `checkedAt` に `YYYY-MM-DD` で記録する。 |
| `updatedAt` | 共通カタログを実際に更新した日を記録する。取得できない情報の確認日や、古い評価の評価日を一括で書き換えない。 |

同名車種や仕様の統合・削除は通常の更新に含めない。車両 ID は個人評価、走行記録、比較、個人画像の対応に使われる。データと画像の追加で `localStorage` や IndexedDB、バックアップ形式を変更しない。実データをスクリーンショットやテスト素材として共有しない。

一覧の出典説明には Ver.0.6.2 時点で「12月3日付の Steam ガイド」という表示がある。採用する出典や評価日が変わる場合は、`app.js` のこの表示文を実際の根拠に合わせて更新し、レビューに含める。

## 4. 利用できる画像を追加する

- 新規車両はまず該当仕様の実車、または再利用可能なゲーム内画像を探す。Wikimedia Commons などの個別ファイルページで、画像の原作者・改変条件・再配布条件を確認する。画像ページを閲覧できることだけで利用可と判断しない。利用条件に合わない場合や権利関係が確認できない場合は代替アイコンを使う。[Wikimedia Commons の再利用ガイド](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia)
- 車体が見える写真を選び、一覧用の軽量 WebP を `assets/cars/<id>-thumb.webp` に、詳細・比較用 WebP を `assets/cars/<id>.webp` に置く。現在の画像を目安に、一覧用はおおむね幅336 px、詳細用は幅736～768 px以内で、縦横比を維持する。
- `car-images.json` の `images[車両ID]` に `thumbnail`、`detail`、`subject`、`title`、`author`、`source`、`license`、`licenseUrl`、`edits` を記録する。加工内容には縮小、WebP化、実際に行ったトリミングなどを記す。継承条件がある画像は派生ファイルにもその条件を適用する。
- ベース車両の代表画像は `representative: true` と `note` で仕様差を明示する。既存画像を共有する場合は `representativeOf` にベースの車両 ID を指定し、ベースと同じ画像パス、原作者、出典、ライセンスを使う。代表画像の参照先をさらに別の代表画像にしない。
- 一覧、詳細、比較で、ユーザー登録画像 → 共通画像 → 代替アイコンの順に表示されることを確認する。共通画像自体はリポジトリ内のファイルから配信し、出典 URL は参照用リンクとして扱う。画像やゲーム用の設定値を取得するための有料 API・有料サービスは導入しない。

## 5. 承認前に差分とリリース候補を検証する

1. 比較元との ID 単位の差分を確認する。新規 ID、分類変更、出典追加、日付だけの変更、代表画像追加を分け、意図しない ID の削除、同一カテゴリーでの重複、無効な出典参照、ファイル不足がないことを確認する。
2. 実際の更新がある場合は、公開中の版と重複しない次のバージョンを候補にして、リポジトリ直下で `node prepare-release.mjs <候補バージョン>` を実行する。生成される `index.html`、`manifest.webmanifest`、`sw.js` をデータ・画像の差分と一緒に確認する。バージョン表記、バージョン付き URL、SRI、Service Worker 内の SHA-256 が揃っていることと、`git diff --check` が成功することを確認する。実質的な差分がなければ、調査結果を提示し、不要なリリース候補は作らない。
3. 既存の `decodeCatalog` で候補データを読み込ませ、画像の参照先と台帳を確認する。公開パスと同じ `/tcmf-meta-lab/` 配下をローカルの HTTP サーバーで配信し、別のブラウザプロファイルで新規起動と旧版からの更新を検証する。
4. 旧版の記録を再現する架空の走行記録、個人評価、個人画像、旧版・現行版バックアップを用意し、更新前後で保持・復元できることを確認する。オンライン初回起動後に通信を切り、カタログと画像が表示されることを確かめる。画像破損時の代替表示、編集中のリロード抑止、配信ファイルの欠落・ハッシュ不一致時に旧版が使えることも確認する。実施できなかった検証は報告する。

カタログの検証には、リポジトリ直下で次の読み取り専用コマンドを使える。既定の比較元は `origin/main`。公開済みコミットが別にある場合は `BASE_REF` に指定する。

```sh
(
set -e
baseline_file="$(mktemp)"
trap 'rm -f -- "$baseline_file"' EXIT
git show "${BASE_REF:-origin/main}:meta-data.json" > "$baseline_file"
node --input-type=module - "$baseline_file" <<'JS'
import { existsSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const previous = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const candidate = JSON.parse(readFileSync('meta-data.json', 'utf8'));
const catalog = runInNewContext(readFileSync('data.js', 'utf8') + '\ndecodeCatalog(candidate);', { URL, candidate });
const ids = new Set(catalog.vehicles.map(vehicle => vehicle.id));

if (previous.vehicles.some(vehicle => !ids.has(vehicle.id))) throw new Error('既存車両 ID の欠落');
const { images } = JSON.parse(readFileSync('car-images.json', 'utf8'));
for (const [id, image] of Object.entries(images)) {
  if (!ids.has(id) || !existsSync(image.thumbnail) || !existsSync(image.detail)) {
    throw new Error(`画像参照の不整合: ${id}`);
  }
}
console.log(`車両 ${ids.size} 台、共通画像 ${Object.keys(images).length} 台`);
JS
)
```

## 6. 変更内容を提示し、承認を受けて公開する

承認依頼では、比較元のコミットと候補バージョンを示し、次をまとめる。

- 公式パッチの版・日付・関係する変更。
- 追加車両と評価変更の一覧。車両 ID、旧評価、新評価、採用根拠、評価日と確認日が分かるようにする。出典リンクは各項目の末尾に置く。
- 新規画像、代表画像、未収録車両。収録数が変わる場合は前後の件数を示す。
- 調査できなかった情報源、未確認事項、出典間の相違、検証結果と未実施項目。

承認を受けるまでは候補をローカルに保持する。プッシュ、PR 作成、GitHub Pages への公開は承認後に進める。承認済みの範囲を超える変更が必要になった場合は、その変更点を提示して改めて承認を受ける。

承認後、差分とリモートの状態を再確認し、承認済みの変更をコミットして `main` にプッシュする。GitHub Pages の最新ビルドがそのコミットで完了したことを確認し、公開ページの表示、配信された JSON・画像・Worker の整合性、オフライン再起動を確認する。GitHub CLI が使える場合は `gh api repos/ninebreaker9bios-cmyk/tcmf-meta-lab/pages/builds/latest` でビルド状態とコミットを照合できる。[TCMF META LAB 公開ページ](https://ninebreaker9bios-cmyk.github.io/tcmf-meta-lab/)

公開に失敗した場合は、失敗した段階と原因、公開中の版、未反映の変更を報告する。権限変更、強制プッシュ、公開設定変更を伴う復旧はユーザーに確認する。
