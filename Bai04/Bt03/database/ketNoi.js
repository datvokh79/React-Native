
import * as SQLite from 'expo-sqlite/next';

const TEN_CSDL = 'classroom_desk.db';

let ketNoiCSDL = null;
let dangKhoiTao = null;

// Mở kết nối SQLite và tái sử dụng kết nối hiện có.
export async function moCSDL() {
  if (ketNoiCSDL) {
    return ketNoiCSDL;
  }

  if (dangKhoiTao) {
    return dangKhoiTao;
  }

  dangKhoiTao = (async () => {
    const db = await SQLite.openDatabaseAsync(TEN_CSDL);

    // Bật khóa ngoại để bảo đảm quan hệ giữa hai bảng.
    await db.execAsync('PRAGMA foreign_keys = ON;');

    ketNoiCSDL = db;
    return db;
  })();

  try {
    return await dangKhoiTao;
  } finally {
    dangKhoiTao = null;
  }
}
