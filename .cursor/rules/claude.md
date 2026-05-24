---
# Project Rules

## Stack
- Next.js 14 App Router (TypeScript)
- Tailwind CSS
- Anthropic SDK (`@anthropic-ai/sdk`)

## File structure
src/ は使わない。すべて app/ 直下に置く。

app/
  api/convert/route.ts   # Anthropic API ルート
  page.tsx               # メイン UI
  layout.tsx             # ルートレイアウト
.env.local               # ANTHROPIC_API_KEY（gitignore 済み）

## Rules
- コンポーネントは app/ 直下にまとめ、components/ フォルダは作らない
- API キーはサーバーサイド (route.ts) のみで使う。クライアントに渡さない
- fetch は /api/convert へ POST するだけ。SDK を直接クライアントで呼ばない
- 型は必要最小限。過度な型定義ファイルを作らない
- コメントは日本語 OK
---
