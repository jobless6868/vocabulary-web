import sql from "mssql/msnodesqlv8";

let pool: Promise<sql.ConnectionPool> | null = null;

export function getPool() {
  pool ??= sql
    .connect({ connectionString: process.env.DB_CONNECTION! } as unknown as sql.config)
    .catch((error) => {
      pool = null;
      throw error;
    });
  return pool;
}