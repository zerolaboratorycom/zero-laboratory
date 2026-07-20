# アニメーション一覧

共通ルール:

- **スクロールリビール (仕様): opacity 0→1 / translateY 30px→0 / duration 0.7s / easeOut**
- UIトランジション (ホバー等): 0.3s / ease-lab (`cubic-bezier(0.4, 0, 0.2, 1)`)
- 派手な3D禁止
- `prefers-reduced-motion: reduce` の場合、すべて無効化されます (globals.css + 各コンポーネントで対応済み)

| #   | 場所 (ファイル)                   | 内容                               | 時間                    | 距離・量                     | Ease              |
| --- | --------------------------------- | ---------------------------------- | ----------------------- | ---------------------------- | ----------------- |
| 1   | ローディング (LoadingScreen.tsx)  | Øが回転しながらフェードイン        | 0.8s                    | rotate 0→20°                 | easeOut           |
| 2   | ローディング                      | Brand Copy 表示                    | 0.5s (0.7s遅延)         | y 8px→0                      | easeOut           |
| 3   | ローディング                      | 全体Fade Out→ページ表示            | 0.6s                    | opacity 1→0                  | easeOut           |
| 4   | Hero (AnimatedTitle.tsx)          | ロゴタイトルが行ごとにフェードイン | 各0.7s (0.12s間隔)      | y 40%→0                      | easeOut           |
| 5   | Hero (Hero.tsx)                   | キャッチコピー2段が遅れて表示      | 各0.7s (0.7/0.9s遅延)   | y 30px→0                     | easeOut           |
| 6   | Hero (ScrollIndicator.tsx)        | SCROLLがゆっくり点滅 + 縦線伸縮    | 2.4s ループ             | opacity 0.5⇄1 / scaleY 1⇄0.4 | easeInOut         |
| 7   | Hero (LaboCharacter)              | LABOくんの瞬き                     | 4.5s ループ             | 目 scaleY 1→0.1→1            | linear(times指定) |
| 8   | 全セクション共通 (Reveal.tsx)     | スクロールリビール                 | 0.7s                    | opacity 0→1 + y 30px→0       | easeOut           |
| 9   | リスト要素 (LIVE/GOODS/LOG等)     | 上記リビールの時間差               | +0.05〜0.08s×n          | 同上                         | easeOut           |
| 10  | Navbar (Navbar.tsx)               | 透明→白背景の切り替え              | 0.3s                    | background-color             | ease-lab          |
| 11  | Navbar                            | モバイルメニュー開閉               | 0.3s                    | フェード + y −8px            | easeOut           |
| 12  | リンク / ナビ                     | ホバーで色→アクセント              | 0.3s                    | color                        | ease-lab          |
| 13  | Button (Button.tsx)               | ホバーで反転 (黒 / 赤)             | 0.3s                    | 背景・文字色                 | ease-lab          |
| 14  | MvPlayer                          | 再生ボタンのホバー/クリック        | 0.3s                    | scale 1.08 / 0.95            | easeOut           |
| 15  | MUSIC (MusicArchive / MvPlayer)   | ジャケットのホバーズーム           | 0.7s                    | scale 1.02〜1.03             | ease-lab          |
| 16  | カーソル (CustomCursor.tsx)       | Øがマウス追従                      | spring (剛性500/減衰40) | —                            | spring            |
| 17  | カーソル                          | hover scale 1.4 / click scale 0.8  | 0.2s                    | scale                        | easeOut           |
| 18  | CONTACT (LaboCharacter)           | LABOくんが手を振る (wave)          | 1.6s ループ             | 腕 rotate 0→14→−6°           | easeInOut         |
| 19  | (予備) LaboCharacter idle         | ゆっくり浮き沈み                   | 3.2s ループ             | y ±3px                       | easeInOut         |
| 20  | (予備) LaboCharacter walk         | 弾みながら傾く                     | 0.9s ループ             | y ±2px / rotate ±1.5°        | easeInOut         |
| 21  | スクロール全体 (SmoothScroll.tsx) | Lenis慣性スクロール                | duration 1.1            | —                            | easeOutCubic      |

## 新しいアニメーションを足す時のチェックリスト

- [ ] `Reveal` で実現できないか? (できるなら新規実装しない)
- [ ] スクロール系は 0.7s / easeOut / y30px に揃っているか
- [ ] UIホバー系は 0.3s / ease-lab に揃っているか
- [ ] 移動量は30px以内・スケールは±8%以内か
- [ ] reduced-motion で無効になるか
