
export function kiemTraLop(tenLop) {
  const ten = String(tenLop || '').trim();

  if (!ten) {
    return {
      hopLe: false,
      thongBao: 'Vui lòng nhập tên lớp.',
    };
  }

  if (ten.length < 2) {
    return {
      hopLe: false,
      thongBao: 'Tên lớp phải có ít nhất 2 ký tự.',
    };
  }

  if (ten.length > 50) {
    return {
      hopLe: false,
      thongBao: 'Tên lớp không được vượt quá 50 ký tự.',
    };
  }

  return {
    hopLe: true,
    thongBao: '',
  };
}

export function kiemTraSinhVien(sinhVien) {
  const {
    class_id,
    code,
    fullname,
    email,
    phone,
    score,
  } = sinhVien;

  if (!class_id) {
    return loi('Vui lòng chọn lớp học.');
  }

  if (!String(code || '').trim()) {
    return loi('Vui lòng nhập mã sinh viên.');
  }

  if (String(code).trim().length > 30) {
    return loi('Mã sinh viên không được vượt quá 30 ký tự.');
  }

  if (!String(fullname || '').trim()) {
    return loi('Vui lòng nhập họ và tên.');
  }

  if (String(fullname).trim().length > 100) {
    return loi('Họ tên không được vượt quá 100 ký tự.');
  }

  if (!String(email || '').trim()) {
    return loi('Vui lòng nhập email.');
  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      String(email).trim()
    )
  ) {
    return loi('Email không đúng định dạng.');
  }

  if (!String(phone || '').trim()) {
    return loi('Vui lòng nhập số điện thoại.');
  }

  if (!/^[0-9+()\-\s]{8,15}$/.test(String(phone).trim())) {
    return loi('Số điện thoại không hợp lệ.');
  }

  if (
    score === '' ||
    score === null ||
    score === undefined ||
    !Number.isFinite(Number(score)) ||
    Number(score) < 0 ||
    Number(score) > 10
  ) {
    return loi('Điểm phải nằm trong khoảng từ 0 đến 10.');
  }

  return {
    hopLe: true,
    thongBao: '',
  };
}

function loi(thongBao) {
  return {
    hopLe: false,
    thongBao,
  };
}
