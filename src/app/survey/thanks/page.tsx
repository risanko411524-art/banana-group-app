import Link from "next/link";

export default function SurveyThanksPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 via-yellow-100/30 to-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-yellow-200 text-center">
        <span className="text-6xl block mb-4">🍌</span>
        <h1 className="text-2xl font-bold text-yellow-800 mb-3">
          ありがとうございます！
        </h1>
        <p className="text-gray-600 mb-6">
          アンケートの回答を受け付けました。
          <br />
          一緒に頑張っていきましょう！
        </p>
        <Link
          href="/"
          className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-yellow-900 font-bold py-3 px-8 rounded-lg transition-all shadow-md hover:shadow-lg"
        >
          トップページへ
        </Link>
      </div>
    </main>
  );
}
