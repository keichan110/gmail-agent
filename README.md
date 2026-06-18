# gas-ts-template

TypeScript・Rollup・Biome・VitestによるGoogle Apps Script（GAS）開発テンプレート。Gemini APIラッパーと指数バックオフリトライをはじめから含む。

## 技術スタック

| 役割 | 技術 |
|---|---|
| ランタイム | Node.js 24 / pnpm 11 |
| 言語 | TypeScript 5 |
| バンドラー | Rollup 4 |
| デプロイ | clasp 3 |
| Lint / Format | Biome |
| テスト | Vitest |
| CI/CD | GitHub Actions |

## このテンプレートの使い方

1. GitHub上で **"Use this template"** をクリックして新しいリポジトリを作成
2. クローンして依存関係をインストール：
   ```sh
   pnpm install
   ```
3. GASプロジェクトをセットアップ（[docs/setup/google-app-script-setup.md](docs/setup/google-app-script-setup.md) 参照）
4. スクリプトプロパティを設定（下記参照）
5. `src/index.ts` の `doPost` を実装する

## スクリプトプロパティ

GASのスクリプトエディタから **プロジェクトの設定 → スクリプトプロパティ** に以下を設定します。

| プロパティ名 | 内容 |
|---|---|
| `GEMINI_API_KEY` | Gemini APIキー |
| `GEMINI_MODEL` | 使用するモデル（例: `gemini-3.5-flash`） |

独自のプロパティを追加する場合は `src/config.ts` の `Config` 型に追加します。

## 前提条件

- Node.js `24.x`（`.node-version` 参照）
- pnpm `11.4.0`

バージョン管理ツールは問いません（nvm / fnm / mise / volta など）。

## コマンド

```sh
pnpm install        # 依存関係のインストール
pnpm build          # TypeScript → dist/ にビルド
pnpm typecheck      # 型チェックのみ
pnpm check          # Biome lint + format（自動修正）
pnpm test           # テスト実行
pnpm test:watch     # ウォッチモードでテスト
```

## デプロイ

### ローカルから

```sh
pnpm exec clasp login
cp .clasp.json.example .clasp.json  # scriptId を記入
pnpm build
pnpm exec clasp push
```

### GitHub Actions による自動デプロイ

`main` ブランチへのpushで自動デプロイされます。**Settings → Secrets and variables → Actions** に以下を登録してください。

| Secret名 | 内容 | 取得元 |
|---|---|---|
| `CLASP_REFRESH_TOKEN` | OAuthリフレッシュトークン | `~/.clasprc.json` の `tokens.default.refresh_token` |
| `CLASP_CLIENT_ID` | クライアントID | `~/.clasprc.json` の `tokens.default.client_id` |
| `CLASP_CLIENT_SECRET` | クライアントシークレット | `~/.clasprc.json` の `tokens.default.client_secret` |
| `CLASP_SCRIPT_ID` | GASプロジェクトのスクリプトID | script.google.com のURL または `.clasp.json` の `scriptId` |
| `CLASP_DEPLOYMENT_ID` | ウェブアプリのデプロイID | GASエディタで初回手動デプロイ後、「デプロイを管理」から確認 |

## ディレクトリ構成

```
gas-ts-template/
├── src/
│   ├── index.ts        # GASエントリポイント（doPost を実装する）
│   ├── config.ts       # スクリプトプロパティの読み込みと Config 型定義
│   ├── gemini.ts       # Gemini API ラッパー（指数バックオフリトライ付き）
│   ├── log.ts          # ロギングユーティリティ
│   └── utils.ts        # GASレスポンス生成ユーティリティ
├── dist/               # ビルド出力（clasp pushの対象、git管理外）
├── docs/
│   ├── guides/         # GAS開発ガイドライン
│   └── setup/          # GASセットアップ手順
├── .github/workflows/
│   ├── ci.yml          # CI（typecheck + lint + test + build）
│   └── deploy.yml      # 自動デプロイ（clasp push）
├── appsscript.json     # GASマニフェスト
└── .clasp.json.example # clasp設定テンプレート
```

## セキュリティ

- `.clasp.json`（スクリプトID）はgit管理外
- APIキー類はすべてGASのスクリプトプロパティで管理
- `pnpm-workspace.yaml` の `minimumReleaseAge: 4320` により、公開から3日未満のパッケージはインストール不可（サプライチェーン攻撃対策）
