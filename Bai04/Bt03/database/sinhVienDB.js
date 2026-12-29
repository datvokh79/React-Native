
import { moCSDL } from './ketNoi';

// Lấy danh sách sinh viên và tên lớp tương ứng.
export async function layDanhSachSinhVien() {
  const db = await moCSDL();

  return await db.getAllAsync(`
    SELECT
      s.id,
      s.class_id,
      s.code,
      s.fullname,
      s.email,
      s.phone,
      s.score,
      c.name AS tenLop
    FROM students s
    INNER JOIN classes c ON c.id = s.class_id
    ORDER BY s.fullname COLLATE NOCASE ASC
  `);
}

// Thêm sinh viên mới.
export async function themSinhVien(sinhVien) {
  const db = await moCSDL();

  const {
    class_id,
    code,
    fullname,
    email,
    phone,
    score,
  } = sinhVien;

  kiemTraThongTin(sinhVien);

  const ketQua = await db.runAsync(
    `INSERT INTO students
      (class_id, code, fullname, email, phone, score)
     VALUES (?, ?, ?, ?, ?, ?);`,
    [
      Number(class_id),
      String(code).trim(),
      String(fullname).trim(),
      String(email).trim(),
      String(phone).trim(),
      Number(score),
    ]
  );

  return ketQua.lastInsertRowId;
}

// Cập nhật thông tin sinh viên.
export async function capNhatSinhVien(id, sinhVien) {
  const db = await moCSDL();

  const {
    class_id,
    code,
    fullname,
    email,
    phone,
    score,
  } = sinhVien;

  kiemTraThongTin(sinhVien);

  const ketQua = await db.runAsync(
    `UPDATE students
     SET
       class_id = ?,
       code = ?,
       fullname = ?,
       email = ?,
       phone = ?,
       score = ?
     WHERE id = ?;`,
    [
      Number(class_id),
      String(code).trim(),
      String(fullname).trim(),
      String(email).trim(),
      String(phone).trim(),
      Number(score),
      id,
    ]
  );

  if (ketQua.changes === 0) {
    throw new Error('Không tìm thấy sinh viên cần cập nhật.');
  }

  return true;
}

// Xóa sinh viên.
export async function xoaSinhVien(id) {
  const db = await moCSDL();

  const ketQua = await db.runAsync(
    'DELETE FROM students WHERE id = ?;',
    [id]
  );

  if (ketQua.changes === 0) {
    throw new Error('Không tìm thấy sinh viên cần xóa.');
  }

  return true;
}

// Tìm kiếm sinh viên theo mã hoặc họ tên.
export async function timKiemSinhVien(tuKhoa) {
  const db = await moCSDL();

  const tuTim = `%${String(tuKhoa || '').trim()}%`;

  return await db.getAllAsync(
    `SELECT
       s.*,
       c.name AS tenLop
     FROM students s
     INNER JOIN classes c ON c.id = s.class_id
     WHERE s.code LIKE ? OR s.fullname LIKE ?
     ORDER BY s.fullname COLLATE NOCASE ASC;`,
    [tuTim, tuTim]
  );
}

// Lọc sinh viên theo lớp.
export async function locTheoLop(classId) {
  const db = await moCSDL();

  if (classId === null || classId === undefined || classId === '') {
    return await layDanhSachSinhVien();
  }

  return await db.getAllAsync(
    `SELECT
       s.*,
       c.name AS tenLop
     FROM students s
     INNER JOIN classes c ON c.id = s.class_id
     WHERE s.class_id = ?
     ORDER BY s.fullname COLLATE NOCASE ASC;`,
    [Number(classId)]
  );
}

// Sắp xếp sinh viên theo tên hoặc điểm.
export async function sapXepSinhVien(
  cotSapXep = 'fullname',
  thuTu = 'ASC'
) {
  const db = await moCSDL();

  // Chỉ chấp nhận những cột và chiều sắp xếp hợp lệ.
  const cacCotHopLe = ['fullname', 'score', 'code'];
  const cot = cacCotHopLe.includes(cotSapXep)
    ? cotSapXep
    : 'fullname';

  const chieu = String(thuTu).toUpperCase() === 'DESC'
    ? 'DESC'
    : 'ASC';

  const bieuThucSapXep = cot === 'fullname'
    ? 's.fullname COLLATE NOCASE'
    : `s.${cot}`;

  return await db.getAllAsync(`
    SELECT
      s.*,
      c.name AS tenLop
    FROM students s
    INNER JOIN classes c ON c.id = s.class_id
    ORDER BY ${bieuThucSapXep} ${chieu};
  `);
}

// Kiểm tra dữ liệu trước khi ghi vào database.
function kiemTraThongTin(sinhVien) {
  const {
    class_id,
    code,
    fullname,
    email,
    phone,
    score,
  } = sinhVien;

  if (!class_id) {
    throw new Error('Vui lòng chọn lớp học.');
  }

  if (!String(code || '').trim()) {
    throw new Error('Vui lòng nhập mã sinh viên.');
  }

  if (!String(fullname || '').trim()) {
    throw new Error('Vui lòng nhập họ và tên.');
  }

  if (!String(email || '').trim()) {
    throw new Error('Vui lòng nhập email.');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    throw new Error('Email không đúng định dạng.');
  }

  if (!String(phone || '').trim()) {
    throw new Error('Vui lòng nhập số điện thoại.');
  }

  if (!/^[0-9+()\-\s]{8,15}$/.test(String(phone).trim())) {
    throw new Error('Số điện thoại không hợp lệ.');
  }

  if (
    score === '' ||
    score === null ||
    score === undefined ||
    !Number.isFinite(Number(score)) ||
    Number(score) < 0 ||
    Number(score) > 10
  ) {
    throw new Error('Điểm phải nằm trong khoảng từ 0 đến 10.');
  }
}
