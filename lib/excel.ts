export type Entry = { language: "english" | "japanese"; word: string; meaning: string };

const LANGUAGE_HEADERS: Record<string, Entry["language"]> = {
  "tiếng nhật": "japanese",
  "tiếng anh": "english",
};

const clean = (cell: unknown) => String(cell ?? "").normalize("NFC").trim();

// Tìm các cặp cột "Tiếng Nhật/Tiếng Anh" + "Nghĩa" rồi đọc các dòng bên dưới
export function readEntries(rows: unknown[][]): Entry[] {
  const entries: Entry[] = [];
  let columns: { word: number; meaning: number; language: Entry["language"] }[] = [];

  for (const row of rows) {
    const cells = Array.from(row, clean);
    const headers: typeof columns = [];

    cells.forEach((cell, i) => {
      const language = LANGUAGE_HEADERS[cell.toLowerCase()];
      if (!language) return;
      for (let j = i + 1; j <= i + 3; j++) {
        if (cells[j]?.toLowerCase() === "nghĩa") {
          headers.push({ word: i, meaning: j, language });
          break;
        }
      }
    });

    if (headers.length > 0) {
      columns = headers; // gặp dòng tiêu đề
      continue;
    }

    for (const column of columns) {
      const word = cells[column.word];
      const meaning = cells[column.meaning];
      if (word && meaning) entries.push({ language: column.language, word, meaning });
    }
  }

  return entries;
}