import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

const SYSTEM_PROMPT =
  "プロンプトエンジニアリングの専門家として、入力された簡潔な指示文を詳細なMarkdownプロンプトに変換する。## 役割、## タスク概要、## 詳細な指示・要件、## 出力形式・制約 などのセクションを使って構造化する。Markdownのみ出力。";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY?.trim();

    if (!apiKey || apiKey === "ここにAPIキーを入力") {
      return NextResponse.json(
        {
          error:
            "ANTHROPIC_API_KEY が設定されていません。.env.local（ローカル）または Vercel の環境変数に API キーを追加してください。",
        },
        { status: 500 }
      );
    }

    const { prompt } = (await request.json()) as { prompt?: string };

    if (!prompt?.trim()) {
      return NextResponse.json(
        { error: "prompt is required" },
        { status: 400 }
      );
    }

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: prompt }],
    });

    const textBlock = message.content.find((block) => block.type === "text");
    const result =
      textBlock && textBlock.type === "text" ? textBlock.text : "";

    return NextResponse.json({ result });
  } catch (error) {
    console.error("API convert error:", error);

    const message =
      error instanceof Error ? error.message : "Conversion failed";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
