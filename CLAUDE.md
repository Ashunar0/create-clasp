# create-clasp

GAS (Google Apps Script) プロジェクトのセットアップを自動化するCLIツール。Viteのようなスムーズな開発体験を提供する。

## 概要

`clasp create` + TypeScript環境構築を一発で行い、その後のbuild/pushもスムーズにするツール。

## 仕様

### 基本情報

| 項目 | 内容 |
|------|------|
| ツール名 | `create-clasp` |
| 提供形態 | CLIツール（npm公開） |
| 技術スタック | TypeScript + @clack/prompts + cac |

### コマンド

```bash
# 初期化（インタラクティブ）
npx create-clasp init
npx create-clasp init my-project  # プロジェクト名指定

# ビルド（TypeScriptコンパイル）
npx create-clasp build

# プッシュ（build + clasp push）
npx create-clasp push
```

### init時の質問項目

1. **プロジェクト名** - ディレクトリ名とGASプロジェクト名に使用
2. **GASプロジェクト種類** - standalone, sheets, docs, forms, slides, webapp から選択
3. **パッケージマネージャー** - pnpm, npm, yarn から選択

### initで生成されるもの

```
my-project/
├── src/
│   └── index.ts          # 初期コード
├── dist/                 # ビルド出力先
├── appsscript.json       # GAS設定（clasp createで生成）
├── .clasp.json           # clasp設定（clasp createで生成）
├── .claspignore          # push除外設定
├── tsconfig.json         # TypeScript設定
├── package.json          # npm scripts含む
└── .gitignore            # Git除外設定
```

### package.json scripts

```json
{
  "scripts": {
    "build": "tsc",
    "push": "tsc && clasp push"
  }
}
```

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2019",
    "module": "none",
    "lib": ["ES2019"],
    "rootDir": "src",
    "outDir": "dist",
    "types": ["google-apps-script"],
    "strict": true
  },
  "include": ["src/**/*.ts"]
}
```

### .claspignore

```
node_modules/**
src/**
*.map
```

### 初期コード (src/index.ts)

```typescript
function hello() {
  Logger.log("Hello GAS from TypeScript");
}
```

## 依存パッケージ

### ツール本体の依存

- `@clack/prompts` - インタラクティブUI
- `cac` - コマンド引数パーサー
- `@google/clasp` - GAS CLIツール（peerDependency）

### 生成されるプロジェクトの依存

- `typescript` - devDependency
- `@types/google-apps-script` - devDependency

## 前提条件

- Node.js >= 18
- `clasp login` 済み
- Google Apps Script API 有効化済み

## 開発メモ

### 参考: 手動セットアップ手順

`docs/setup.md` に元々の手動手順が記載されている。このツールはその手順を自動化する。

### GASの制約

- `import/export` は使えない（`module: "none"`）
- ファイル分割は `namespace` を使う
- DOM型は使えない（`lib: ["ES2019"]` で明示）
