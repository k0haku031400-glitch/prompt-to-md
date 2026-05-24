"use client";

import { useState } from "react";

const TEMPLATES = [
  {
    label: "タスク指示",
    text: "ブログ記事を書いて。テーマはAIと仕事の未来。日本語で2000字。",
  },
  {
    label: "ペルソナ設定",
    text: "プロのマーケター視点で、30代女性向けスキンケアのキャッチコピーを考えて。",
  },
  {
    label: "出力形式指定",
    text: "売上データを分析して月別トレンドと上位3商品を表にまとめて。",
  },
  {
    label: "Chain-of-Thought",
    text: "難しい数学の問題をステップバイステップで全部見せながら解いて。",
  },
] as const;

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleConvert = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setError("");
    setOutput("");

    try {
      const res = await fetch("/api/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "変換に失敗しました");
      }

      setOutput(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "変換に失敗しました");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-gray-200 px-6 py-4">
        <h1 className="text-xl font-bold text-gray-900">Prompt to Markdown</h1>
        <p className="mt-1 text-sm text-gray-500">
          簡潔な指示文を詳細な Markdown プロンプトに変換
        </p>
      </header>

      <main className="flex flex-1 flex-col gap-4 p-6 lg:flex-row">
        {/* 左: 入力 */}
        <section className="flex flex-1 flex-col gap-3">
          <label className="text-sm font-medium text-gray-700">
            入力プロンプト
          </label>
          <textarea
            className="min-h-[280px] flex-1 resize-y rounded-lg border border-gray-600 bg-gray-900 p-3 text-sm text-white placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="例: ブログ記事を書いて。テーマはAIと仕事の未来。日本語で2000字。"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <p className="text-right text-xs text-gray-400">
            {input.length} 文字
          </p>

          <div className="flex flex-wrap gap-2">
            {TEMPLATES.map((tpl) => (
              <button
                key={tpl.label}
                type="button"
                onClick={() => setInput(tpl.text)}
                className="rounded-full border border-gray-300 bg-gray-50 px-3 py-1 text-xs text-gray-700 transition hover:bg-gray-100"
              >
                {tpl.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleConvert}
            disabled={loading || !input.trim()}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "変換中..." : "変換する"}
          </button>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}
        </section>

        {/* 右: 出力 */}
        <section className="flex flex-1 flex-col gap-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">
              出力（Markdown）
            </label>
            {output && (
              <button
                type="button"
                onClick={handleCopy}
                className="rounded border border-gray-300 px-3 py-1 text-xs text-gray-700 transition hover:bg-gray-50"
              >
                コピー
              </button>
            )}
          </div>
          <pre className="min-h-[280px] flex-1 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm leading-relaxed text-gray-800 whitespace-pre-wrap">
            {output || "変換結果がここに表示されます"}
          </pre>
        </section>
      </main>
    </div>
  );
}
