import sql from "mssql/msnodesqlv8";
import * as XLSX from "xlsx";
import { getPool } from "@/lib/db";
import { readEntries } from "@/lib/excel";

export async function GET() {
  const pool = await getPool();
  const result = await pool.request().query("SELECT COUNT(*) AS total FROM dbo.Vocabulary");
  return Response.json(result.recordset[0]);
}

export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get("file");

  if (!(file instanceof File)) {
    return Response.json({ error: "Thiếu file" }, { status: 400 });
  }

  const workbook = XLSX.read(Buffer.from(await file.arrayBuffer()), { type: "buffer" });
  const entries = workbook.SheetNames.flatMap((name) =>
    readEntries(
      XLSX.utils.sheet_to_json<unknown[]>(workbook.Sheets[name], { header: 1, defval: "" }),
    ),
  );

  const pool = await getPool();
  let added = 0;
  let skipped = 0;

  for (const { language, word, meaning } of entries) {
    const result = await pool
      .request()
      .input("word", sql.NVarChar(200), word)
      .input("meaning", sql.NVarChar(500), meaning)
      .input("language", sql.NVarChar(10), language)
      .query(`
        INSERT INTO dbo.Vocabulary (Word, Meaning, Language, CreatedAt)
        SELECT @word, @meaning, @language, SYSDATETIME()
        WHERE NOT EXISTS (
          SELECT 1 FROM dbo.Vocabulary WHERE Word = @word AND Language = @language
        )
      `);

    if (result.rowsAffected[0] === 1) added++;
    else skipped++;
  }

  return Response.json({ added, skipped });
}