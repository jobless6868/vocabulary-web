import sql from "mssql/msnodesqlv8";
import { getPool } from "@/lib/db";

function shuffle(items: string[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export async function GET(request: Request) {
  const language = new URL(request.url).searchParams.get("language") ?? "english";
  const pool = await getPool();

  // 10 từ ngẫu nhiên
  const words = await pool
    .request()
    .input("language", sql.NVarChar(10), language)
    .query("SELECT TOP 10 Word, Meaning FROM dbo.Vocabulary WHERE Language = @language ORDER BY NEWID()");

  // các nghĩa dùng làm đáp án sai
  const meanings = await pool
    .request()
    .input("language", sql.NVarChar(10), language)
    .query(`
      SELECT TOP 100 Meaning
      FROM (SELECT DISTINCT Meaning FROM dbo.Vocabulary WHERE Language = @language) AS m
      ORDER BY NEWID()
    `);

  const questions = words.recordset.map((row: { Word: string; Meaning: string }) => {
    const wrong = shuffle(
      meanings.recordset
        .map((m: { Meaning: string }) => m.Meaning)
        .filter((m: string) => m !== row.Meaning),
    ).slice(0, 3);

    return { word: row.Word, answer: row.Meaning, options: shuffle([row.Meaning, ...wrong]) };
  });

  return Response.json(questions);
}