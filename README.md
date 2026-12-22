# React-TypeScript-Electron-Sample
React(TypeScript)+Electronのひな形。

画面は [Vite](https://vite.dev/) で動かします（2026-12 に Create React App から移行）。Node.js 20.19 以上（テストは 22.12 以上）が必要です。

## コマンド

| コマンド | 内容 |
|---|---|
| `npm run electron:dev` | Vite の開発サーバー（http://localhost:3000）と Electron を起動。画面の変更はすぐに反映される |
| `npm start` | 画面だけをブラウザ用に起動（http://localhost:3000）。`window.myAPI` は Electron の preload が用意するので、ブラウザではボタンが動かない |
| `npm run build` | 画面を `build/` に出力（Electron がファイルから開けるよう、相対パスで出力） |
| `npm test` | テスト（Vitest） |

## 構成

- `src/`: 画面（React）
- `electron/electron.ts`: Electron のメインプロセス。開発中は http://localhost:3000、配布時は `build/index.html` を開く
- `electron/preload.ts`: 画面に `window.myAPI` を渡す（型は `src/@types/global.d.ts`）
- `tsc -p electron` で `build/electron/` にコンパイルされ、`package.json` の `main`（`build/electron/electron.js`）から起動する

配布用にまとめるときは、`npm run build` の後に `npx tsc -p electron` を実行する（`vite build` は `build/` を空にしてから出力するため、この順番にする）。
