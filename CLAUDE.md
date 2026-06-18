# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

TypeScript・Rollup・Biome・VitestによるGoogle Apps Script（GAS）開発テンプレート。Gemini APIラッパーを含む。claspでデプロイする。


## 必須ルール

- 実装コードを修正したら、typecheck、lint、testを実行し、失敗しないことを**必ず確認**すること
- pnpm-lock.yamlは直接編集しないこと
- claspコマンドは実行しないこと

## コマンド

```sh
pnpm install          # 依存関係のインストール
pnpm build            # TypeScript → dist/ にバンドル（appsscript.jsonもコピー）
pnpm typecheck        # 型チェックのみ（tsc --noEmit）
pnpm lint             # Biome lint
pnpm check            # Biome lint + format（--writeで自動修正）
pnpm test             # Vitest テスト実行
pnpm test:watch       # ウォッチモードでテスト
```

単一テストファイルの実行:
```sh
pnpm exec vitest run src/gemini.test.ts
```

## アーキテクチャ

### 重要な設計上の制約

**GAS環境**: `UrlFetchApp`・`PropertiesService`・`ContentService` はGAS固有のグローバルAPIで、Node.jsには存在しない。

**バンドル方式**: GASはES modules非対応のため、Rollupで単一ファイル（`dist/bundle.js`）に結合してESM形式で出力する。`disableEntryPointTreeShaking`プラグインによりエントリポイントの関数が除去されないよう保護し、`export {}` 行も除去している。GASエントリポイント関数（`doPost` 等）はglobalに露出する必要があるため、`biome-ignore`コメントで`noUnusedVariables`を抑制している。

**設定値**: すべてGASのスクリプトプロパティで管理（`GEMINI_API_KEY`, `GEMINI_MODEL`）。`.clasp.json` はgit管理外。

### モジュール構成

| ファイル | 役割 |
|---|---|
| `src/index.ts` | GASエントリポイント。`doPost` を実装する |
| `src/config.ts` | スクリプトプロパティ読み込みと `Config` 型定義 |
| `src/gemini.ts` | Gemini API ラッパー（指数バックオフリトライ付き） |
| `src/log.ts` | ロギングユーティリティ |
| `src/utils.ts` | `createResponse()`（GASレスポンス生成） |
