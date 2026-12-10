# THIẾT KẾ ỨNG DỤNG CÁ NHÂN – FRAMELOG

**Tên bài nộp:** MyApp_V1  
**Tên ứng dụng:** FRAMELOG – Personal Photography Journal  
**Sinh viên thực hiện:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Mã sinh viên:** CDCNTT18B09  
**Nền tảng:** Expo / React Native
**LINK ỨNG DỤNG EXPO SNACK:**  
[https://snack.expo.dev/@tiendatkh79/myapp_v1]

---

## 1. Ý tưởng ứng dụng

FRAMELOG là ứng dụng nhật ký nhiếp ảnh cá nhân, được xây dựng với mục đích lưu giữ những bức ảnh và câu chuyện gắn liền với từng khoảnh khắc trong cuộc sống.

Thay vì chỉ đơn thuần là một thư viện hình ảnh, FRAMELOG hướng đến việc kết hợp giữa lưu trữ ảnh và ghi chép cảm xúc. Người dùng có thể xem bộ sưu tập ảnh mẫu, tạo nhật ký cho từng khoảnh khắc và quản lý thông tin cá nhân trong cùng một ứng dụng.

**Thông điệp thiết kế:**

“Every frame holds a story.”  
(Mỗi khung hình đều lưu giữ một câu chuyện.)

Ứng dụng sử dụng phong cách Dark Editorial với nền tối, màu chữ sáng và điểm nhấn Bronze, tạo cảm giác tối giản, hiện đại và mang hơi hướng của một cuốn tạp chí nhiếp ảnh.

## 2. Mục tiêu ứng dụng

- Xây dựng giao diện ứng dụng cá nhân bằng React Native.
- Tổ chức giao diện thành các màn hình và component riêng biệt.
- Sử dụng State để quản lý điều hướng và dữ liệu nhật ký.
- Hiển thị hình ảnh và thông tin từ dữ liệu mẫu.
- Thực hành truyền dữ liệu giữa các component thông qua Props.
- Xây dựng giao diện thân thiện, dễ sử dụng và có tính cá nhân hóa.

## 3. Các chức năng chính

### 3.1. Trang chủ (Home)

- Hiển thị phần giới thiệu ứng dụng FRAMELOG.
- Hiển thị một bức ảnh nổi bật.
- Giới thiệu các bộ sưu tập ảnh theo thể loại.
- Hiển thị số lượng ảnh thuộc từng thể loại.

### 3.2. Thư viện ảnh (Gallery)

- Hiển thị danh sách ảnh dưới dạng lưới.
- Phân loại ảnh theo các chủ đề: Chân dung, Du lịch, Đường phố và Thiên nhiên.
- Lọc ảnh theo từng thể loại.
- Chọn ảnh để xem thông tin chi tiết như tiêu đề, địa điểm, ngày chụp và mô tả.

### 3.3. Nhật ký (Journal)

- Tạo nhật ký mới với tiêu đề, địa điểm và nội dung câu chuyện.
- Chọn thể loại và hình ảnh liên quan.
- Hiển thị danh sách nhật ký đã tạo.
- Xóa nhật ký khi không còn cần thiết.
- Tự động cập nhật số lượng nhật ký.

### 3.4. Cá nhân (Profile)

- Hiển thị ảnh đại diện và thông tin cá nhân.
- Thống kê số lượng ảnh, nhật ký và thể loại.
- Hiển thị thông tin về ứng dụng và người phát triển.

## 4. Cấu trúc thư mục

```text
MyApp_V1/
├── App.js
└── src/
    ├── assets/
        └── avatar.jpg
    ├── components/
    │   ├── Header.js
    │   ├── BottomNavigation.js
    │   ├── FeaturedPhoto.js
    │   ├── PhotoGrid.js
    │   ├── PhotoItem.js
    │   ├── JournalForm.js
    │   ├── JournalEntry.js
    │   ├── ProfileCard.js
    │   └── StatItem.js
    ├── screens/
    │   ├── HomeScreen.js
    │   ├── GalleryScreen.js
    │   ├── JournalScreen.js
    │   └── ProfileScreen.js
    ├── data/
    │   └── photos.js
    └── styles/
        └── theme.js
```

## 5. Các component và chức năng

| Component | Chức năng |
|---|---|
| Header | Hiển thị tiêu đề và thông tin đầu trang. |
| BottomNavigation | Thanh điều hướng giữa bốn màn hình. |
| FeaturedPhoto | Hiển thị ảnh nổi bật tại trang chủ. |
| PhotoGrid | Sắp xếp và hiển thị danh sách ảnh dạng lưới. |
| PhotoItem | Hiển thị từng ảnh cùng thông tin cơ bản. |
| JournalForm | Cung cấp biểu mẫu tạo nhật ký mới. |
| JournalEntry | Hiển thị nội dung nhật ký và chức năng xóa. |
| ProfileCard | Hiển thị ảnh đại diện và thông tin cá nhân. |
| StatItem | Hiển thị từng chỉ số thống kê. |

## 6. Các màn hình (Screens)

| Màn hình | File phụ trách | Vai trò |
|---|---|---|
| Trang chủ | HomeScreen.js | Tổng quan và ảnh nổi bật. |
| Thư viện | GalleryScreen.js | Hiển thị và lọc ảnh. |
| Nhật ký | JournalScreen.js | Tạo, xem và xóa nhật ký. |
| Cá nhân | ProfileScreen.js | Thông tin và thống kê cá nhân. |

## 7. Công nghệ sử dụng

- **React Native:** Xây dựng giao diện ứng dụng di động.
- **Expo Snack:** Môi trường phát triển và chạy thử ứng dụng trực tuyến.
- **JavaScript:** Xử lý logic và dữ liệu.
- **React Hooks (useState):** Quản lý trạng thái điều hướng và nhật ký.
- **Props:** Truyền dữ liệu và hàm xử lý giữa các component.
- **StyleSheet:** Xây dựng và quản lý giao diện.
- **React Native Core Components:** View, Text, Image, ScrollView, Pressable, TextInput và các thành phần giao diện khác.

## 8. Phạm vi phiên bản V1

FRAMELOG phiên bản 1.0.0 sử dụng dữ liệu hình ảnh mẫu và quản lý nhật ký trong bộ nhớ của ứng dụng. Phiên bản này chưa tích hợp cơ sở dữ liệu, tài khoản đăng nhập hoặc chức năng đồng bộ dữ liệu trực tuyến.

## 9. Kết luận

FRAMELOG là ứng dụng cá nhân được xây dựng nhằm thực hành kiến thức React Native thông qua một sản phẩm có ý tưởng và phong cách thiết kế riêng.

Quá trình phát triển giúp vận dụng kiến thức về component, props, state, xử lý sự kiện và tổ chức cấu trúc dự án. Ứng dụng hướng đến giao diện trực quan, dễ sử dụng và thể hiện được dấu ấn cá nhân của người thực hiện.

---

**LINK ỨNG DỤNG EXPO SNACK:**  
[https://snack.expo.dev/@tiendatkh79/myapp_v1]
