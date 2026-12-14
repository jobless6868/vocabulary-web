"use client";

import { useState } from "react";

type Language = "english" | "japanese";

const questions = {
  english: [
    {
      word: "abandon",
      correctAnswer: "từ bỏ",
      options: [
        "từ bỏ",
        "đạt được",
        "chính xác",
        "thử thách",
      ],
    },
    {
      word: "achieve",
      correctAnswer: "đạt được",
      options: [
        "thu thập",
        "đạt được",
        "từ bỏ",
        "cải thiện",
      ],
    },
    {
      word: "accurate",
      correctAnswer: "chính xác",
      options: [
        "nguy hiểm",
        "phổ biến",
        "chính xác",
        "khó khăn",
      ],
    },
  ],

  japanese: [
    {
      word: "食べる",
      correctAnswer: "ăn",
      options: [
        "ăn",
        "uống",
        "ngủ",
        "đi",
      ],
    },
    {
      word: "飲む",
      correctAnswer: "uống",
      options: [
        "ăn",
        "uống",
        "xem",
        "đọc",
      ],
    },
    {
      word: "見る",
      correctAnswer: "xem",
      options: [
        "viết",
        "nghe",
        "xem",
        "nói",
      ],
    },
  ],
};

export default function StudyPage() {

  const [language, setLanguage] = useState<Language | null>(null);

  const [started, setStarted] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [selectedAnswer, setSelectedAnswer] =
    useState<string | null>(null);

  const [score, setScore] = useState(0);

  const currentQuestions =
    language ? questions[language] : [];

  const question =
    currentQuestions[currentQuestion];

  /*
   * ============================
   * MÀN HÌNH CHỌN NGÔN NGỮ
   * ============================
   */

  if (!started) {

    return (
      <main className="min-h-screen bg-gray-100 px-6 py-12">

        <div className="mx-auto max-w-2xl">

          <div className="rounded-3xl bg-white p-10 shadow-sm">

            <h1 className="text-center text-3xl font-bold">
              Kiểm tra từ vựng
            </h1>

            <p className="mt-3 text-center text-gray-500">
              Chọn ngôn ngữ bạn muốn kiểm tra
            </p>

            {/* CHỌN NGÔN NGỮ */}

            <div className="mt-10 grid gap-4 md:grid-cols-2">

              {/* ENGLISH */}

              <button
                onClick={() => setLanguage("english")}
                className={`rounded-2xl border-2 p-6 text-left transition ${
                  language === "english"
                    ? "border-black bg-gray-100"
                    : "border-gray-200 hover:border-black"
                }`}
              >

                <div className="text-4xl">
                  🇬🇧
                </div>

                <h2 className="mt-4 text-xl font-bold">
                  English
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Kiểm tra từ vựng tiếng Anh
                </p>

              </button>

              {/* JAPANESE */}

              <button
                onClick={() => setLanguage("japanese")}
                className={`rounded-2xl border-2 p-6 text-left transition ${
                  language === "japanese"
                    ? "border-black bg-gray-100"
                    : "border-gray-200 hover:border-black"
                }`}
              >

                <div className="text-4xl">
                  🇯🇵
                </div>

                <h2 className="mt-4 text-xl font-bold">
                  日本語
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Kiểm tra từ vựng tiếng Nhật
                </p>

              </button>

            </div>

            {/* SỐ CÂU */}

            <div className="mt-8 rounded-2xl bg-gray-100 p-5">

              <div className="flex justify-between">

                <span className="text-gray-600">
                  Số câu kiểm tra
                </span>

                <strong>
                  30 câu
                </strong>

              </div>

            </div>

            {/* BUTTON */}

            <button
              disabled={!language}
              onClick={() => setStarted(true)}
              className="mt-6 w-full rounded-xl bg-black px-6 py-4 font-semibold text-white transition disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              KIỂM TRA
            </button>

          </div>

        </div>

      </main>
    );
  }

  /*
   * ============================
   * KIỂM TRA
   * ============================
   */

  function handleAnswer(answer: string) {

    if (selectedAnswer !== null) {
      return;
    }

    setSelectedAnswer(answer);

    if (answer === question.correctAnswer) {

      setScore(score + 1);

    }

  }

  function nextQuestion() {

    setSelectedAnswer(null);

    if (
      currentQuestion <
      currentQuestions.length - 1
    ) {

      setCurrentQuestion(
        currentQuestion + 1
      );

    }

  }

  /*
   * ============================
   * KẾT QUẢ
   * ============================
   */

  const isFinished =
    currentQuestion ===
      currentQuestions.length - 1 &&
    selectedAnswer !== null;

  if (isFinished) {

    return (
      <main className="min-h-screen bg-gray-100 px-6 py-12">

        <div className="mx-auto max-w-2xl">

          <div className="rounded-3xl bg-white p-10 text-center shadow-sm">

            <div className="text-5xl">
              🎉
            </div>

            <h1 className="mt-6 text-3xl font-bold">
              Hoàn thành!
            </h1>

            <p className="mt-3 text-gray-500">
              Bạn đã hoàn thành bài kiểm tra.
            </p>

            <div className="mt-8">

              <p className="text-sm text-gray-500">
                Điểm số
              </p>

              <p className="mt-2 text-5xl font-bold">
                {score} / {currentQuestions.length}
              </p>

            </div>

            <button
              onClick={() => {

                setStarted(false);
                setCurrentQuestion(0);
                setSelectedAnswer(null);
                setScore(0);

              }}
              className="mt-8 rounded-xl bg-black px-6 py-3 font-semibold text-white"
            >
              Kiểm tra lại
            </button>

          </div>

        </div>

      </main>
    );
  }

  /*
   * ============================
   * MÀN HÌNH CÂU HỎI
   * ============================
   */

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">

      <div className="mx-auto max-w-2xl">

        {/* TIẾN ĐỘ */}

        <div className="mb-6">

          <div className="flex justify-between text-sm text-gray-500">

            <span>
              Câu {currentQuestion + 1} / 30
            </span>

            <span>
              {language === "english"
                ? "English"
                : "日本語"}
            </span>

          </div>

          <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">

            <div
              className="h-full bg-black transition-all"
              style={{
                width: `${
                  ((currentQuestion + 1) / 30) * 100
                }%`,
              }}
            />

          </div>

        </div>

        {/* CÂU HỎI */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <p className="text-center text-sm font-medium text-gray-500">
            Chọn nghĩa đúng
          </p>

          <h1 className="mt-8 text-center text-5xl font-bold">
            {question.word}
          </h1>

          {/* ĐÁP ÁN */}

          <div className="mt-10 space-y-3">

            {question.options.map(
              (option) => {

                const isCorrect =
                  option ===
                  question.correctAnswer;

                const isSelected =
                  option === selectedAnswer;

                let className =
                  "w-full rounded-xl border p-4 text-left transition ";

                if (
                  selectedAnswer === null
                ) {

                  className +=
                    "border-gray-200 bg-white hover:border-black hover:bg-gray-50";

                }

                if (
                  selectedAnswer !== null &&
                  isCorrect
                ) {

                  className +=
                    "border-green-500 bg-green-50 text-green-700";

                }

                if (
                  selectedAnswer !== null &&
                  isSelected &&
                  !isCorrect
                ) {

                  className +=
                    "border-red-500 bg-red-50 text-red-700";

                }

                return (
                  <button
                    key={option}
                    onClick={() =>
                      handleAnswer(option)
                    }
                    disabled={
                      selectedAnswer !== null
                    }
                    className={className}
                  >
                    {option}
                  </button>
                );

              }
            )}

          </div>

          {/* KẾT QUẢ CÂU */}

          {selectedAnswer !== null && (

            <div className="mt-6">

              {selectedAnswer ===
              question.correctAnswer ? (

                <p className="font-semibold text-green-600">
                  ✓ Chính xác!
                </p>

              ) : (

                <p className="font-semibold text-red-600">
                  ✗ Sai rồi.
                  <br />
                  Đáp án đúng là:
                  {" "}
                  {question.correctAnswer}
                </p>

              )}

              <button
                onClick={nextQuestion}
                className="mt-5 w-full rounded-xl bg-black px-6 py-4 font-semibold text-white"
              >
                {currentQuestion ===
                currentQuestions.length - 1
                  ? "Xem kết quả"
                  : "Câu tiếp theo"}
              </button>

            </div>

          )}

        </div>

      </div>

    </main>
  );
}