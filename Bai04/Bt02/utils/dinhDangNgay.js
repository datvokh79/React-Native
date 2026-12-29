
// Chuyển ngày thành định dạng DD/MM/YYYY
export const dinhDangNgay = (giaTri) => {
  if (!giaTri) return 'Chưa cập nhật';

  const ngay = new Date(giaTri);

  if (Number.isNaN(ngay.getTime())) {
    return 'Ngày không hợp lệ';
  }

  const ngayThang = String(ngay.getDate()).padStart(2, '0');
  const thang = String(ngay.getMonth() + 1).padStart(2, '0');
  const nam = ngay.getFullYear();

  return `${ngayThang}/${thang}/${nam}`;
};

// Chuyển ngày thành định dạng có giờ và phút
export const dinhDangNgayGio = (giaTri) => {
  if (!giaTri) return 'Chưa cập nhật';

  const ngay = new Date(giaTri);

  if (Number.isNaN(ngay.getTime())) {
    return 'Ngày không hợp lệ';
  }

  return ngay.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Lấy thời gian hiện tại theo chuẩn ISO
export const layThoiGianHienTai = () => {
  return new Date().toISOString();
};

// Kiểm tra ngày có hợp lệ không
export const kiemTraNgay = (giaTri) => {
  if (!giaTri) return false;

  return !Number.isNaN(new Date(giaTri).getTime());
};
