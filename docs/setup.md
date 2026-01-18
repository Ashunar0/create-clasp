# GAS × TypeScript × pnpm × clasp セットアップ手順（ローカル用メモ）

このドキュメントは  
**~/dev/gas 配下に新しい GAS プロジェクトを作るときの完全手順**をまとめたもの。

毎回これを見れば、環境構築で迷わない。

---

## 前提（最初に1回だけ）

```bash
npm install -g @google/clasp
clasp login
````

- Google Apps Script API を有効化しておく
- `clasp --help` が動くことを確認

---

## 1. プロジェクト用ディレクトリを作る

```bash
cd ~/dev/gas
mkdir my-gas-project
cd my-gas-project
```

※ **1 GAS = 1 ディレクトリ**（重要）

---

## 2. GAS プロジェクトを作成（紐付け）

```bash
clasp create --type standalone --title "my-gas-project"
```

生成されるもの：

- `appsscript.json`
    
- `Code.gs`（あとで削除）
    

---

## 3. pnpm プロジェクト化

```bash
pnpm init
```

すべて Enter でOK。

---

## 4. 必須パッケージを入れる

```bash
pnpm add -D typescript @types/google-apps-script
```

- `typescript` : コンパイラ本体
    
- `@types/google-apps-script` : GAS の型定義
    

---

## 5. ディレクトリ構成を作る

```bash
mkdir src dist
rm Code.gs
```

構成：

```
my-gas-project/
├─ src/
├─ dist/
├─ appsscript.json
├─ package.json
```

---

## 6. tsconfig.json を作成

```bash
touch tsconfig.json
```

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

### ポイント

- `module: "none"` は必須
- DOM は入れない（衝突防止）

---

## 7. .claspignore を作成

```bash
touch .claspignore
```

```txt
node_modules/**
src/**
*.map
```

👉 **dist だけ push する**

---

## 8. 最初のコードを書く

```bash
touch src/index.ts
```

```ts
function hello() {
  Logger.log("Hello GAS from TypeScript");
}
```

---

## 9. package.json に scripts を追加

```json
{
  "scripts": {
    "build": "tsc",
    "push": "pnpm run build && clasp push"
  }
}
```

---

## 10. 初回 push

```bash
pnpm push
```

成功例：

```
Pushed 2 files.
└─ appsscript.json
└─ dist/index.js
```

---

## 11. GAS エディタを開く

```bash
clasp open-script
```

- `index.js` がある
- `hello` を実行できる
- Logger が出る

→ **環境構築完了**

---

## 12. CLI から関数を実行したい場合（任意）

### デプロイ（1回だけ）

```bash
clasp deploy -d "cli execution"
```

### 実行

```bash
clasp run hello --deploymentId <DEPLOYMENT_ID>
```

---

## ファイル分割ルール（重要）

- `src/` 配下に自由にファイルを増やしてOK
- ❌ `import / export` は使わない    
- ✅ `namespace` を使う

```ts
// drive.ts
namespace DriveUtil {
  export function moveToFolder(fileId: string, folderId: string) {
    const file = DriveApp.getFileById(fileId);
    const folder = DriveApp.getFolderById(folderId);
    folder.addFile(file);
    DriveApp.getRootFolder().removeFile(file);
  }
}
```

---

## Drive で「移動」する場合の基本形

```ts
folder.addFile(file);
DriveApp.getRootFolder().removeFile(file);
```

※ `addFile` は複製ではない（所属を付け替えるだけ）

---

## よくある詰まりポイント

- `src` は **自動生成されない** → `mkdir src`
- DOM 型衝突 → `lib: ["ES2019"]` を明示
- フォーマット効かない → Prettier を defaultFormatter に
