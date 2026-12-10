# BÀI TẬP 1 – THIẾT KẾ GIAO DIỆN ỨNG DỤNG REACT NATIVE

## 1. Thông tin bài tập

- **Tên ứng dụng:** NHA TRANG ƠI!
- **Tên dự án Expo:** MyApp_V2
- **Môn học:** React Native
- **Bài thực hành:** Bài 2 – Bài tập 1: Thiết kế giao diện
- **Sinh viên:** Võ Tiến Đạt
- **Lớp:** CĐ-CNTT18B
- **Mã sinh viên:** CDCNTT18B09

## 2. Giới thiệu ứng dụng

**NHA TRANG ƠI!** là ứng dụng khám phá du lịch lấy cảm hứng từ thành phố biển Nha Trang.

Ứng dụng được thiết kế với mục tiêu giới thiệu các địa điểm tham quan, lưu giữ những địa điểm yêu thích và tạo cảm giác gần gũi cho người dùng khi khám phá thành phố.

### Ý tưởng thiết kế

- Lấy cảm hứng từ cảnh quan và du lịch thành phố Nha Trang.
- Sử dụng màu xanh biển làm màu chủ đạo.
- Kết hợp màu đỏ và vàng tạo điểm nhấn, gợi liên tưởng đến màu sắc quốc kỳ Việt Nam.
- Giao diện hiện đại, dễ quan sát và sử dụng.
- Toàn bộ nội dung hiển thị được Việt hóa.

## 3. Công nghệ sử dụng

- React Native
- JavaScript
- Expo Snack
- StyleSheet
- Các thành phần giao diện React Native: View, Text, Image, ScrollView, Pressable, TextInput.

## 4. Đường dẫn dự án

- **GitHub:** https://github.com/datvokh79/React-Native
- **Expo Snack:** [DÁN LINK CHIA SẺ TRỰC TIẾP CỦA MYAPP_V2 TẠI ĐÂY]
- **Trang quản lý Expo Snacks:** https://expo.dev/accounts/tiendatkh79/snacks

## 5. Cấu trúc giao diện

Ứng dụng được chia thành 4 màn hình chính:

| Màn hình | Chức năng giao diện |
|---|---|
| Trang chủ | Giới thiệu ứng dụng, hình ảnh nổi bật, danh mục và địa điểm du lịch. |
| Yêu thích | Hiển thị danh sách các địa điểm được lưu dưới dạng dữ liệu minh họa. |
| Bản đồ | Mô phỏng bản đồ thành phố, vị trí khám phá và danh sách địa điểm. |
| Cá nhân | Hiển thị hồ sơ, thông tin người dùng, thống kê và các mục tiện ích. |

## 6. Các thành phần giao diện (Components)

| Thành phần | Vai trò |
|---|---|
| DauTrang.js | Hiển thị logo, lời chào và phần giới thiệu trang chủ. |
| AnhNoiBat.js | Hiển thị khu vực hình ảnh và nội dung nổi bật. |
| DanhMuc.js | Trình bày các danh mục khám phá. |
| DiaDiem.js | Hiển thị thông tin từng địa điểm. |
| NoiBat.js | Tổ chức danh sách địa điểm nổi bật. |
| ThanhDieuHuong.js | Hiển thị thanh điều hướng giữa các màn hình. |

## 7. Cấu trúc thư mục

```text
Bt01/
├── Readme.md
├── MyApp_V2/
│   ├── App.js
│   ├── components/
│   │   ├── DauTrang.js
│   │   ├── AnhNoiBat.js
│   │   ├── DanhMuc.js
│   │   ├── DiaDiem.js
│   │   ├── NoiBat.js
│   │   └── ThanhDieuHuong.js
│   ├── screens/
│   │   ├── TrangChu.js
│   │   ├── YeuThich.js
│   │   ├── BanDo.js
│   │   └── CaNhan.js
│   ├── data/
│   │   └── diaDiem.js
│   └── styles/
│       └── mauSac.js
└── images/
    ├── 01-trang-chu.png
    ├── 02-yeu-thich.png
    ├── 03-ban-do.png
    ├── 04-ca-nhan.png
    └── 05-cau-truc-components.png
```

*Lưu ý: Cấu trúc trên là cấu trúc tham khảo để sắp xếp bài nộp. Hãy điều chỉnh theo đúng vị trí các file thực tế của dự án.*

## 8. Hình ảnh kết quả thực hiện

### 8.1. Giao diện Trang chủ

![Giao diện Trang chủ](images/01-trang-chu.png)

### 8.2. Giao diện Yêu thích

![Giao diện Yêu thích](images/02-yeu-thich.png)

### 8.3. Giao diện Bản đồ

![Giao diện Bản đồ](images/03-ban-do.png)

### 8.4. Giao diện Cá nhân

![Giao diện Cá nhân](images/04-ca-nhan.png)

### 8.5. Cấu trúc Components

![Cấu trúc Components](images/05-cau-truc-components.png)

## 9. Kết quả đạt được

Sau khi thực hiện bài tập, ứng dụng đã xây dựng được 4 màn hình giao diện chính với phong cách thiết kế thống nhất.

Các thành phần được chia thành những component riêng biệt nhằm giúp mã nguồn rõ ràng, dễ quản lý và thuận tiện khi chỉnh sửa.

Bài tập tập trung vào thiết kế giao diện và tổ chức component, chưa triển khai cơ sở dữ liệu hoặc chức năng xử lý dữ liệu thực tế.

---

**KẾT THÚC BÀI TẬP 1**
