// Tính khoảng cách giữa hai tọa độ theo công thức Haversine
export function khoangCach(a, b) {
  const banKinhTraiDat = 6371;

  const rad = (goc) => (goc * Math.PI) / 180;

  const deltaLat = rad(b.latitude - a.latitude);
  const deltaLon = rad(b.longitude - a.longitude);

  const h =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) *
      Math.cos(rad(b.latitude)) *
      Math.sin(deltaLon / 2) ** 2;

  return (
    banKinhTraiDat *
    2 *
    Math.asin(Math.sqrt(Math.min(1, h)))
  );
}

// Định dạng quãng đường theo đơn vị km
export const km = (n) => {
  return `${Number(n || 0).toFixed(2)} km`;
};

// Định dạng ngày giờ theo tiếng Việt
export const gio = (t) => {
  return new Date(t).toLocaleString('vi-VN');
};

// Chuyển mili giây thành giờ:phút:giây
export function thoiGian(ms) {
  const tongGiay = Math.max(0, Math.floor(ms / 1000));

  const gio = Math.floor(tongGiay / 3600);
  const phut = Math.floor(tongGiay / 60) % 60;
  const giay = tongGiay % 60;

  return [gio, phut, giay]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
}