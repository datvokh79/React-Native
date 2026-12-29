
import { moCSDL } from './ketNoi';

// Lấy số lượng sinh viên, lớp học và điểm trung bình toàn trường
export async function layThongKeTongQuan() {
  const db = await moCSDL();

  const ketQua = await db.getFirstAsync(`
    SELECT
      (SELECT COUNT(*) FROM classes) AS tongLop,
      (SELECT COUNT(*) FROM students) AS tongSinhVien,
      (SELECT ROUND(AVG(score), 2) FROM students) AS diemTrungBinh
  `);

  return {
    tongLop: ketQua?.tongLop || 0,
    tongSinhVien: ketQua?.tongSinhVien || 0,
    diemTrungBinh: Number(ketQua?.diemTrungBinh || 0),
  };
}

// Thống kê số sinh viên và điểm trung bình của từng lớp
export async function layThongKeTheoLop() {
  const db = await moCSDL();

  return await db.getAllAsync(`
    SELECT
      classes.id,
      classes.name,
      COUNT(students.id) AS soSinhVien,
      ROUND(AVG(students.score), 2) AS diemTrungBinh
    FROM classes
    LEFT JOIN students
      ON classes.id = students.class_id
    GROUP BY classes.id, classes.name
    ORDER BY classes.name COLLATE NOCASE ASC
  `);
}

// Thống kê số lượng sinh viên theo học lực
export async function layThongKeHocLuc() {
  const db = await moCSDL();

  return await db.getAllAsync(`
    SELECT
      CASE
        WHEN score >= 8.5 THEN 'Giỏi'
        WHEN score >= 7 THEN 'Khá'
        WHEN score >= 5 THEN 'Trung bình'
        ELSE 'Yếu'
      END AS hocLuc,
      COUNT(*) AS soLuong
    FROM students
    GROUP BY hocLuc
    ORDER BY
      CASE hocLuc
        WHEN 'Giỏi' THEN 1
        WHEN 'Khá' THEN 2
        WHEN 'Trung bình' THEN 3
        ELSE 4
      END
  `);
}

// Lấy điểm trung bình của từng lớp để hiển thị biểu đồ
export async function layDiemTrungBinhTheoLop() {
  const db = await moCSDL();

  return await db.getAllAsync(`
    SELECT
      classes.name,
      ROUND(AVG(students.score), 2) AS diemTrungBinh
    FROM classes
    LEFT JOIN students
      ON classes.id = students.class_id
    GROUP BY classes.id, classes.name
    HAVING COUNT(students.id) > 0
    ORDER BY diemTrungBinh DESC
  `);
}
