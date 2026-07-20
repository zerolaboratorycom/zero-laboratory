# デプロイ手順

このプロジェクトは `pnpm build` で `out/` に**静的サイト**を書き出します。
GitHub Pages / Vercel のどちらでも公開できます。パッケージマネージャは pnpm です。

---

## A. GitHub Pages (推奨: 無料・自動)

### 初回のみ

1. GitHubで新しいリポジトリを作る (例: `zero-laboratory`)
2. このプロジェクトをpush

   ```bash
   git init
   git add .
   git commit -m "feat: ZERO LABORATORY official site v2"
   git branch -M main
   git remote add origin https://github.com/ユーザー名/zero-laboratory.git
   git push -u origin main
   ```

3. リポジトリの **Settings → Pages → Source** を **GitHub Actions** に変更

これだけです。`.github/workflows/deploy.yml` (pnpm対応) が入っているので、
以後 `main` にpushするたびに自動でビルド&公開されます。

公開URL: `https://ユーザー名.github.io/zero-laboratory/`

### basePath について (重要)

GitHub Pagesのプロジェクトページは `/リポジトリ名/` 配下で公開されるため、
ビルド時に環境変数 `NEXT_PUBLIC_BASE_PATH` が必要です。
**ワークフロー内で自動設定済み**なので通常は何もしなくてOKです。

独自ドメインやユーザーページ (`ユーザー名.github.io` 直下) で公開する場合は、
`deploy.yml` の `NEXT_PUBLIC_BASE_PATH` の行を削除してください。

---

## B. Vercel

1. https://vercel.com にGitHubでログイン
2. **Add New → Project** → リポジトリを選択
3. Framework: Next.js (自動検出) / Package Manager: pnpm (lockfileから自動検出)
4. **Deploy** を押す

以後 `main` へのpushで自動デプロイされます。
Vercelではルート直下で公開されるため basePath は不要です (未設定なら自動で空になります)。

---

## 環境変数一覧

| 変数                    | 必須                                 | 説明                                                                 |
| ----------------------- | ------------------------------------ | -------------------------------------------------------------------- |
| `NEXT_PUBLIC_BASE_PATH` | GitHub Pagesのプロジェクトページのみ | 公開パス。例: `/zero-laboratory`。Vercel・独自ドメインでは設定しない |

CMS移行後は各サービスのAPIキー (例: `MICROCMS_API_KEY`) を追加します。
APIキーは**絶対にコミットせず**、GitHubの Secrets / Vercelの Environment Variables に登録してください。

---

## ローカルで本番ビルドを確認する

```bash
pnpm build
npx serve out
```
