"use client";

import Link from "next/link";
import { useState } from "react";

type Question = { word: string; answer: string; options: string[] };

export default function StudyPage() {
  const [language, setLanguage] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");

  async function start() {
    setMessage("Đang lấy từ...");
    const response = await fetch(`/api/words/quiz?language=${language}`);
    if (!response.ok) return setMessage("Có lỗi, xem terminal.");

    const data: Question[] = await response.json();
    setMessage(data.length === 0 ? "Chưa có từ nào." : "");
    setQuestions(data);
    setIndex(0);
    setSelected(null);
    setScore(0);
  }

  function choose(option: string) {
    setSelected(option);
    if (option === questions[index].answer) setScore(score + 1);
  }

  function next() {
    setIndex(index + 1);
    setSelected(null);
  }

  const question = questions[index];
  const button = "rounded-xl bg-black px-6 py-3 font-semibold text-white";

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12 text-black">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center">
        <Link href="/" className="text-gray-500">← Trang chủ</Link>

        {questions.length === 0 && (
          <div className="mt-6 space-y-4">
            <h1 className="text-3xl font-bold">Kiểm tra từ vựng</h1>
                        <div className="grid gap-4 sm:grid-cols-2">
              {[
                { value: "english", label: "English", flag: "🇬🇧" },
                { value: "japanese", label: "日本語", flag: "🇯🇵" },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setLanguage(item.value)}
                  className={`rounded-2xl border-2 p-6 text-xl font-bold transition hover:border-black ${
                    language === item.value ? "border-black bg-gray-100" : "border-gray-200"
                  }`}
                >
                  <span className="block text-4xl">{item.flag}</span>
                  {item.label}
                </button>
              ))}
            </div>
            <div>
              <button
                onClick={start}
                disabled={!language}
                className={`${button} disabled:cursor-not-allowed disabled:bg-gray-300`}
              >
                Kiểm tra từ
              </button>
            </div>
            <p>{message}</p>
          </div>
        )}

        {question && (
          <div className="mt-6">
            <p>Câu {index + 1} / {questions.length}</p>
            <h1 className="my-6 text-4xl font-bold">{question.word}</h1>

            {question.options.map((option) => {
              let color = "border-gray-300";
              if (selected !== null && option === question.answer) color = "border-green-500 bg-green-100";
              else if (option === selected) color = "border-red-500 bg-red-100";

              return (
                <button
                  key={option}
                  onClick={() => choose(option)}
                  disabled={selected !== null}
                  className={`mb-3 block w-full rounded-xl border-2 p-3 ${color}`}
                >
                  {option}
                </button>
              );
            })}

            {selected !== null && (
              <div className="space-y-3">
                <p className="font-bold">
                  {selected === question.answer ? "✓ Chính xác!" : `✗ Sai. Đáp án: ${question.answer}`}
                </p>
                <button onClick={next} className={button}>
                  {index === questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo"}
                </button>
              </div>
            )}
          </div>
        )}

        {questions.length > 0 && !question && (
          <div className="mt-6 space-y-4">
            <h1 className="text-3xl font-bold">Đúng {score} / {questions.length}</h1>
            <button onClick={start} className={button}>10 từ tiếp theo</button>
          </div>
        )}
      </div>
    </main>
  );
}