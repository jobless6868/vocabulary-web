"use client";

import { useState, type FormEvent } from "react";

export default function UploadPage() {
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Đang tải lên...");

    const response = await fetch("/api/words", {
      method: "POST",
      body: new FormData(event.currentTarget),
    });

    if (!response.ok) {
      setMessage("Có lỗi, xem terminal để biết chi tiết.");
      return;
    }

    const data = await response.json();
    setMessage(`Đã thêm ${data.added} từ, bỏ qua ${data.skipped} từ đã có.`);
  }

  return (
    <main className="mx-auto max-w-xl p-10">
      <h1 className="text-3xl font-bold">Thêm từ mới</h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <select name="language" className="block rounded border p-2">
          <option value="english">English</option>
          <option value="japanese">日本語</option>
        </select>
        <input type="file" name="file" accept=".xlsx,.xls" required />
        <button className="block rounded bg-black px-6 py-3 text-white">Tải lên</button>
      </form>

      <p className="mt-4">{message}</p>
    </main>
  );
}