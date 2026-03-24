"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const BUSINESS_STAGES = [
  "Stage 1：自己理解・コンセプト期",
  "Stage 2：商品設計期",
  "Stage 3：初集客・検証期",
  "Stage 4：フロント安定期",
  "Stage 5：マネタイズ構築期",
  "Stage 6：仕組み化・拡大期",
];

const MISSING_ELEMENTS = ["スキル・知識", "時間", "マインド", "環境"];

export default function SurveyPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name"),
      business_stage: formData.get("business_stage"),
      missing_element: formData.get("missing_element"),
      concern: formData.get("concern"),
      ideal_future: formData.get("ideal_future"),
      monthly_goals: formData.get("monthly_goals"),
      main_activity: formData.get("main_activity"),
      note_to_risa: formData.get("note_to_risa"),
    };

    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const result = await res.json();
        throw new Error(result.error || "送信に失敗しました。");
      }

      router.push("/survey/thanks");
    } catch (err) {
      setError(err instanceof Error ? err.message : "送信に失敗しました。もう一度お試しください。");
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-yellow-300 px-4 py-3 text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent";
  const labelClass = "block text-sm font-semibold text-yellow-900 mb-1";

  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 via-yellow-100/30 to-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-yellow-200">
        <div className="text-center mb-6">
          <span className="text-5xl">🍌</span>
          <h1 className="text-2xl font-bold text-yellow-800 mt-2">
            現状把握ヒアリングシート
          </h1>
          <p className="text-yellow-600 text-sm mt-1">
            あなたの現状を教えてください
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 名前 */}
          <div>
            <label htmlFor="name" className={labelClass}>
              名前（フルネーム）
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className={inputClass}
              placeholder="山田 太郎"
            />
          </div>

          {/* ビジネスステージ */}
          <div>
            <label className={labelClass}>
              あなたのビジネスの「現在地」を教えてください
            </label>
            <div className="space-y-2 mt-2">
              {BUSINESS_STAGES.map((stage) => (
                <label
                  key={stage}
                  className="flex items-start gap-3 cursor-pointer p-3 rounded-lg border border-yellow-200 hover:border-yellow-400 hover:bg-yellow-50 transition-colors"
                >
                  <input
                    type="radio"
                    name="business_stage"
                    value={stage}
                    required
                    className="mt-0.5 w-4 h-4 text-yellow-500 focus:ring-yellow-400"
                  />
                  <span className="text-gray-700 text-sm">{stage}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 足りない要素 */}
          <div>
            <label className={labelClass}>
              現在の課題を解決するために、今、あなたに「最も足りない」と感じる要素は何ですか？
            </label>
            <div className="space-y-2 mt-2">
              {MISSING_ELEMENTS.map((el) => (
                <label
                  key={el}
                  className="flex items-start gap-3 cursor-pointer p-3 rounded-lg border border-yellow-200 hover:border-yellow-400 hover:bg-yellow-50 transition-colors"
                >
                  <input
                    type="radio"
                    name="missing_element"
                    value={el}
                    required
                    className="mt-0.5 w-4 h-4 text-yellow-500 focus:ring-yellow-400"
                  />
                  <span className="text-gray-700 text-sm">{el}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 悩み・課題 */}
          <div>
            <label htmlFor="concern" className={labelClass}>
              今、あなたが抱えている悩み・課題をできるだけ具体的に教えてください。
            </label>
            <textarea
              id="concern"
              name="concern"
              required
              rows={4}
              className={`${inputClass} resize-none`}
              placeholder="例：何から始めていいかわからない、自分の強みが見つからない..."
            />
          </div>

          {/* 理想の状態 */}
          <div>
            <label htmlFor="ideal_future" className={labelClass}>
              3ヶ月後の「理想の状態」を具体的に言語化してください。
            </label>
            <textarea
              id="ideal_future"
              name="ideal_future"
              required
              rows={4}
              className={`${inputClass} resize-none`}
              placeholder="例：自分の強みを活かしたサービスで初売上を達成していたい..."
            />
          </div>

          {/* 行動目標 */}
          <div>
            <label htmlFor="monthly_goals" className={labelClass}>
              今月、あなたが「絶対達成したい」と考えている具体的な行動目標を3つ書いてください。
            </label>
            <textarea
              id="monthly_goals"
              name="monthly_goals"
              required
              rows={4}
              className={`${inputClass} resize-none`}
              placeholder="1. &#10;2. &#10;3. "
            />
          </div>

          {/* 時間を割いている作業 */}
          <div>
            <label htmlFor="main_activity" className={labelClass}>
              現在、あなたが最も時間を割いている（労力をかけている）作業は何ですか？
            </label>
            <textarea
              id="main_activity"
              name="main_activity"
              required
              rows={3}
              className={`${inputClass} resize-none`}
              placeholder="例：SNS発信のリサーチ、コンテンツ作成..."
            />
          </div>

          {/* その他 */}
          <div>
            <label htmlFor="note_to_risa" className={labelClass}>
              その他、りさへ伝えておきたい情報があればご記入ください
            </label>
            <textarea
              id="note_to_risa"
              name="note_to_risa"
              rows={3}
              className={`${inputClass} resize-none`}
              placeholder="任意"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 disabled:from-yellow-200 disabled:to-yellow-300 text-yellow-900 font-bold py-4 rounded-lg transition-all text-lg cursor-pointer disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            {isSubmitting ? "送信中..." : "送信する 🍌"}
          </button>
        </form>
      </div>
    </main>
  );
}
