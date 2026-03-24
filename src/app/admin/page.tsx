"use client";

import { useState, useEffect } from "react";
import BananaRisaCharacter from "../components/BananaRisaCharacter";
import Link from "next/link";

interface StudentWithLog {
  id: string;
  name: string;
  business_stage: string;
  missing_element: string;
  concern: string;
  ideal_future: string;
  monthly_goals: string;
  main_activity: string;
  note_to_risa: string;
  created_at: string;
  last_log_date: string | null;
  days_since_last_log: number | null;
  needs_alert: boolean;
}

interface DailyLog {
  id: string;
  date: string;
  group_consulting: boolean;
  core_live: boolean;
  seminar: boolean;
  content_viewing: boolean;
  sns_reel: boolean;
  sns_threads: boolean;
  sns_stories: boolean;
  sns_live: boolean;
  sales_offer: boolean;
  description: string;
  ai_message: string;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [students, setStudents] = useState<StudentWithLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<StudentWithLog | null>(null);
  const [studentLogs, setStudentLogs] = useState<DailyLog[]>([]);
  const [loadingDetail, setLoadingDetail] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/students", {
        headers: { "x-admin-password": password },
      });

      if (!res.ok) {
        setError("パスワードが正しくありません");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setStudents(data.students);
      setAuthenticated(true);
    } catch {
      setError("エラーが発生しました");
    } finally {
      setLoading(false);
    }
  }

  async function openDetail(student: StudentWithLog) {
    setSelectedStudent(student);
    setLoadingDetail(true);

    try {
      const res = await fetch(`/api/admin/student/${student.id}`, {
        headers: { "x-admin-password": password },
      });
      if (res.ok) {
        const data = await res.json();
        setStudentLogs(data.logs);
      }
    } catch {
      // ignore
    } finally {
      setLoadingDetail(false);
    }
  }

  // ログインページ
  if (!authenticated) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-yellow-50 via-yellow-100/30 to-white flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 border border-yellow-200 text-center">
          <BananaRisaCharacter mood="normal" size={120} />
          <h1 className="text-xl font-bold text-yellow-800 mt-4 mb-6">
            講師用管理ページ
          </h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="パスワード"
              required
              className="w-full rounded-lg border border-yellow-300 px-4 py-3 text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-center"
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-yellow-900 font-bold py-3 rounded-lg transition-all cursor-pointer shadow-md hover:shadow-lg disabled:opacity-50"
            >
              {loading ? "確認中..." : "ログイン"}
            </button>
          </form>
          <Link href="/" className="inline-block mt-4 text-yellow-600 text-sm underline">
            トップへ戻る
          </Link>
        </div>
      </main>
    );
  }

  // 詳細表示
  if (selectedStudent) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-yellow-50 via-yellow-100/30 to-white px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setSelectedStudent(null)}
            className="text-yellow-600 hover:text-yellow-800 mb-4 flex items-center gap-1 cursor-pointer"
          >
            ← 一覧に戻る
          </button>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-yellow-200 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-yellow-800">{selectedStudent.name}</h1>
                <p className="text-sm text-yellow-600">{selectedStudent.business_stage}</p>
              </div>
              {selectedStudent.needs_alert && (
                <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full">
                  ⚠️ {selectedStudent.days_since_last_log === null ? "未入力" : `${selectedStudent.days_since_last_log}日未入力`}
                </span>
              )}
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-yellow-700">足りない要素</p>
                <p className="text-gray-700">{selectedStudent.missing_element}</p>
              </div>
              <div>
                <p className="font-semibold text-yellow-700">悩み・課題</p>
                <p className="text-gray-700 whitespace-pre-wrap">{selectedStudent.concern}</p>
              </div>
              <div>
                <p className="font-semibold text-yellow-700">3ヶ月後の理想</p>
                <p className="text-gray-700 whitespace-pre-wrap">{selectedStudent.ideal_future}</p>
              </div>
              <div>
                <p className="font-semibold text-yellow-700">今月の行動目標</p>
                <p className="text-gray-700 whitespace-pre-wrap">{selectedStudent.monthly_goals}</p>
              </div>
              <div>
                <p className="font-semibold text-yellow-700">最も時間を割いている作業</p>
                <p className="text-gray-700 whitespace-pre-wrap">{selectedStudent.main_activity}</p>
              </div>
              {selectedStudent.note_to_risa && (
                <div>
                  <p className="font-semibold text-yellow-700">りさへのメモ</p>
                  <p className="text-gray-700 whitespace-pre-wrap">{selectedStudent.note_to_risa}</p>
                </div>
              )}
            </div>
          </div>

          {/* 活動履歴 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-yellow-200">
            <h2 className="text-lg font-bold text-yellow-800 mb-4">📅 活動履歴</h2>
            {loadingDetail ? (
              <p className="text-yellow-600 text-center py-4">読み込み中...</p>
            ) : studentLogs.length === 0 ? (
              <p className="text-gray-500 text-center py-4">まだ活動記録がありません</p>
            ) : (
              <div className="space-y-4">
                {studentLogs.map((log) => {
                  const activities = [
                    log.group_consulting && "グルコン",
                    log.core_live && "コアライブ",
                    log.seminar && "セミナー",
                    log.content_viewing && "視聴",
                    log.sns_reel && "リール",
                    log.sns_threads && "スレッズ",
                    log.sns_stories && "ストーリーズ",
                    log.sns_live && "ライブ",
                    log.sales_offer && "オファー",
                  ].filter(Boolean);

                  return (
                    <div key={log.id} className="border-b border-yellow-100 pb-3 last:border-0">
                      <p className="font-semibold text-yellow-800">{log.date}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {activities.map((a) => (
                          <span
                            key={a as string}
                            className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full"
                          >
                            {a}
                          </span>
                        ))}
                        {activities.length === 0 && (
                          <span className="text-xs text-gray-400">アクティビティなし</span>
                        )}
                      </div>
                      {log.description && (
                        <p className="text-sm text-gray-600 mt-1">{log.description}</p>
                      )}
                      {log.ai_message && (
                        <p className="text-sm text-yellow-700 mt-1 italic">💬 {log.ai_message}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    );
  }

  // 一覧表示
  const alertCount = students.filter((s) => s.needs_alert).length;

  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 via-yellow-100/30 to-white px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-yellow-800">🍌 管理ダッシュボード</h1>
          <Link href="/" className="text-yellow-600 text-sm underline hover:text-yellow-800">
            トップへ
          </Link>
        </div>

        {/* サマリー */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-md p-4 border border-yellow-200 text-center">
            <p className="text-yellow-600 text-sm">受講生数</p>
            <p className="text-3xl font-bold text-yellow-800">{students.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 border border-yellow-200 text-center">
            <p className="text-yellow-600 text-sm">要フォロー</p>
            <p className={`text-3xl font-bold ${alertCount > 0 ? "text-red-600" : "text-green-600"}`}>
              {alertCount}人
            </p>
          </div>
        </div>

        {/* 受講生一覧 */}
        <div className="bg-white rounded-2xl shadow-lg border border-yellow-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-yellow-100 border-b border-yellow-200">
                  <th className="text-left px-4 py-3 text-sm font-semibold text-yellow-800">名前</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-yellow-800">ステージ</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-yellow-800">最終入力</th>
                  <th className="text-center px-4 py-3 text-sm font-semibold text-yellow-800">状態</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr
                    key={student.id}
                    onClick={() => openDetail(student)}
                    className="border-b border-yellow-50 hover:bg-yellow-50 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{student.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {student.business_stage.replace(/Stage \d：/, "")}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {student.last_log_date || "未入力"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {student.needs_alert ? (
                        <span className="inline-block bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-full">
                          ⚠️ 要フォロー
                        </span>
                      ) : (
                        <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
                          ✅ 活動中
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
                {students.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-gray-400">
                      まだ受講生がいません
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
