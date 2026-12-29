
import { moCSDL } from './ketNoi';

// Lấy toàn bộ danh sách lớp học.
export async function layDanhSachLop() {
  const db = await moCSDL();

  return await db.getAllAsync(`
    SELECT
      c.id,
      c.name,
      COUNT(s.id) AS soSinhVien
    FROM classes c
    LEFT JOIN students s ON s.class_id = c.id
    GROUP BY c.id, c.name
    ORDER BY c.name COLLATE NOCASE ASC
  `);
}

// Thêm lớp học mới.
export async function themLop(tenLop) {
  const db = await moCSDL();

  const ten = String(tenLop || '').trim();

  if (!ten) {
    throw new Error('Vui lòng nhập tên lớp.');
  }

  const ketQua = await db.runAsync(
    'INSERT INTO classes (name) VALUES (?);',
    [ten]
  );

  return ketQua.lastInsertRowId;
}

// Cập nhật tên lớp.
export async function capNhatLop(id, tenLop) {
  const db = await moCSDL();

  const ten = String(tenLop || '').trim();

  if (!ten) {
    throw new Error('Vui lòng nhập tên lớp.');
  }

  const ketQua = await db.runAsync(
    'UPDATE classes SET name = ? WHERE id = ?;',
    [ten, id]
  );

  if (ketQua.changes === 0) {
    throw new Error('Không tìm thấy lớp học cần cập nhật.');
  }

  return true;
}

// Xóa lớp học nếu lớp không còn sinh viên.
export async function xoaLop(id) {
  const db = await moCSDL();

  const lop = await db.getFirstAsync(
    'SELECT id FROM classes WHERE id = ?;',
    [id]
  );

  if (!lop) {
    throw new Error('Lớp học không tồn tại.');
  }

  const sinhVien = await db.getFirstAsync(
    'SELECT COUNT(*) AS tong FROM students WHERE class_id = ?;',
    [id]
  );

  if (sinhVien.tong > 0) {
    throw new Error(
      'Không thể xóa lớp vì vẫn còn sinh viên thuộc lớp này.'
    );
  }

  const ketQua = await db.runAsync(
    'DELETE FROM classes WHERE id = ?;',
    [id]
  );

  return ketQua.changes > 0;
}
