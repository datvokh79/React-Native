
export function dinhDangDiem(diem) {
  if (diem === null || diem === undefined || diem === '') {
    return 'Chưa có điểm';
  }

  const giaTri = Number(diem);

  if (!Number.isFinite(giaTri)) {
    return 'Chưa có điểm';
  }

  return giaTri.toFixed(1);
}

export function dinhDangSoLuong(soLuong) {
  return Number(soLuong || 0).toLocaleString('vi-VN');
}

export function dinhDangNgay(ngay = new Date()) {
  return new Date(ngay).toLocaleDateString('vi-VN');
}

// Lấy chữ viết tắt từ họ tên
export function vietTatTen(hoTen) {
  if (!hoTen || !String(hoTen).trim()) {
    return 'SV';
  }

  const cacTu = String(hoTen).trim().split(/\s+/);

  if (cacTu.length === 1) {
    return cacTu[0].substring(0, 2).toUpperCase();
  }

  return (
    cacTu[0][0] +
    cacTu[cacTu.length - 1][0]
  ).toUpperCase();
}

// Tên hàm tương thích với component TheSinhVien
export function layChuCaiDau(hoTen) {
  return vietTatTen(hoTen);
}

// Xếp loại học tập
export function xepLoaiHocTap(diem) {
  if (diem === null || diem === undefined || diem === '') {
    return 'Chưa có điểm';
  }

  const giaTri = Number(diem);

  if (!Number.isFinite(giaTri)) {
    return 'Chưa có điểm';
  }

  if (giaTri >= 8.5) return 'Giỏi';
  if (giaTri >= 7) return 'Khá';
  if (giaTri >= 5) return 'Trung bình';

  return 'Yếu';
}

// Tên hàm tương thích với component đang gọi dinhDang.xepLoai()
export function xepLoai(diem) {
  return xepLoaiHocTap(diem);
}
