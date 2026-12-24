export const hoSoRong = {
  maSinhVien: '',
  hoTen: '',
  lop: '',
  email: '',
  soThich: '',
  anhDaiDien: '',
};

export function kiemTraHoSo(hoSo) {
  const loi = {};

  if (!hoSo.maSinhVien.trim()) {
    loi.maSinhVien = 'Vui lòng nhập mã sinh viên.';
  }

  if (!hoSo.hoTen.trim()) {
    loi.hoTen = 'Vui lòng nhập họ và tên.';
  }

  if (!hoSo.lop.trim()) {
    loi.lop = 'Vui lòng nhập lớp.';
  }

  if (!hoSo.email.trim()) {
    loi.email = 'Vui lòng nhập email.';
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      hoSo.email.trim()
    )
  ) {
    loi.email = 'Email không đúng định dạng.';
  }

  if (
    !hoSo.soThich
      .split(',')
      .some((s) => s.trim())
  ) {
    loi.soThich = 'Vui lòng nhập sở thích.';
  }

  return loi;
}

export function chuanHoaHoSo(hoSo) {
  return {
    maSinhVien: hoSo.maSinhVien.trim().toUpperCase(),
    hoTen: hoSo.hoTen.trim(),
    lop: hoSo.lop.trim().toUpperCase(),
    email: hoSo.email.trim(),
    soThich: hoSo.soThich
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .join(', '),

    // Giữ lại ảnh đại diện khi lưu hồ sơ
    anhDaiDien: hoSo.anhDaiDien || '',
  };
}