import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <div className="mx-auto max-w-6xl px-6 py-16">

        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900">
            Vocabulary Daily
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Học từ vựng mỗi ngày, tiến bộ từng ngày.
          </p>

            <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/study"
              className="rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-gray-700"
            >
              Bắt đầu học
            </Link>
            <Link
              href="/upload"
              className="rounded-xl border-2 border-black px-6 py-3 font-semibold text-black transition hover:bg-black hover:text-white"
            >
              Thêm từ
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="text-3xl">📚</div>

            <h2 className="mt-4 text-xl font-bold">
              30 từ mỗi ngày
            </h2>

            <p className="mt-2 text-gray-600">
              Học một lượng từ vừa phải mỗi ngày để duy trì thói quen.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="text-3xl">🧠</div>

            <h2 className="mt-4 text-xl font-bold">
              Kiểm tra kiến thức
            </h2>

            <p className="mt-2 text-gray-600">
              Làm các dạng bài khác nhau để ghi nhớ từ lâu hơn.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="text-3xl">📊</div>

            <h2 className="mt-4 text-xl font-bold">
              Theo dõi tiến độ
            </h2>

            <p className="mt-2 text-gray-600">
              Theo dõi số từ đã học và kết quả của bạn.
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}