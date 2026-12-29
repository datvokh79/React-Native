
import { moCSDL } from './ketNoi';

// Tạo các bảng và thiết lập cấu trúc cơ sở dữ liệu.
export async function khoiTaoCSDL() {
  const db = await moCSDL();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL COLLATE NOCASE UNIQUE
    );

    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,

      class_id INTEGER NOT NULL,

      code TEXT NOT NULL COLLATE NOCASE UNIQUE,

      fullname TEXT NOT NULL,

      email TEXT NOT NULL,

      phone TEXT NOT NULL,

      score REAL NOT NULL
        CHECK (score >= 0 AND score <= 10),

      FOREIGN KEY (class_id)
        REFERENCES classes(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
    );

    CREATE INDEX IF NOT EXISTS idx_students_class
    ON students(class_id);

    CREATE INDEX IF NOT EXISTS idx_students_fullname
    ON students(fullname COLLATE NOCASE);
  `);

  return db;
}
