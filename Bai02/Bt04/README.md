# BÀI TẬP 04 – MULTISCREENAPP

## 1. Thông tin bài tập

- **Tên ứng dụng:** MultiScreenApp
- **Tên concept:** FRAMELOG STORIES
- **Phong cách giao diện:** Cinematic Street
- **Công nghệ:** React Native
- **Môi trường thực hiện:** Expo Snack
- **Điều hướng:** React Navigation – Stack Navigation

### Giới thiệu

MultiScreenApp là ứng dụng giới thiệu những câu chuyện thông qua hình ảnh đường phố, cuộc sống và du lịch. Giao diện được xây dựng theo phong cách nhiếp ảnh điện ảnh, sử dụng nền tối kết hợp với màu cam trầm để tạo điểm nhấn.

Ứng dụng gồm ba màn hình chính: Trang chủ, Danh sách câu chuyện và Chi tiết câu chuyện. Người dùng có thể chọn một câu chuyện trong danh sách để xem nội dung và hình ảnh chi tiết.

**Thông điệp của ứng dụng:**  
*Streets have stories.*

## 2. Link ứng dụng Expo

- **Tên bài nộp:** MultiScreenApp
- **Link Expo Snack:** https://snack.expo.dev/@tiendatkh79/multiscreenapp

## 3. Cấu trúc thư mục

```text
MultiScreenApp/
│
├── App.js
│
├── assets/
│   └── images/
│       ├── after-the-rain.jpg
│       ├── last-light.jpg
│       ├── strangers.jpg
│       ├── city-never-sleeps.jpg
│       ├── quiet-journey.jpg
│       └── golden-moments.jpg
│
├── components/
│   ├── TheCauChuyen.js
│   ├── AnhNoiBat.js
│   └── NutQuayLai.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── ListScreen.js
│   └── DetailScreen.js
│
├── navigation/
│   └── DieuHuong.js
│
├── data/
│   └── cauChuyen.js
│
└── styles/
    └── mauSac.js
```

### Chức năng của từng thư mục

| Thư mục / Tập tin | Chức năng |
|---|---|
| App.js | Tập tin khởi chạy ứng dụng và thiết lập NavigationContainer. |
| assets/images | Lưu trữ hình ảnh sử dụng trong ứng dụng. |
| components | Chứa các thành phần giao diện được sử dụng lại. |
| screens | Chứa ba màn hình chính của ứng dụng. |
| navigation | Thiết lập Stack Navigation và chuyển đổi màn hình. |
| data | Lưu dữ liệu các câu chuyện. |
| styles | Quản lý màu sắc dùng chung. |

## 4. Quá trình xây dựng ứng dụng

### 4.1. Xây dựng dữ liệu câu chuyện

**Tập tin:** `data/cauChuyen.js`

Đầu tiên, tạo dữ liệu mẫu để quản lý nội dung các câu chuyện. Thay vì viết thông tin trực tiếp trong từng màn hình, dữ liệu được lưu tập trung để thuận tiện khi hiển thị và chỉnh sửa.

Các trường dữ liệu chính:

| Trường | Ý nghĩa |
|---|---|
| id | Mã định danh câu chuyện. |
| tieuDe | Tiêu đề tiếng Anh. |
| phuDe | Tiêu đề phụ tiếng Việt. |
| danhMuc | Nhóm chủ đề của câu chuyện. |
| moTa | Nội dung mô tả. |
| tenAnh | Tên tập tin hình ảnh. |

Ví dụ một phần dữ liệu:

```js
{
  id: '01',
  tieuDe: 'AFTER THE RAIN',
  phuDe: 'Thành phố sau cơn mưa',
  danhMuc: 'STREET / NIGHT',
  moTa: 'Những con đường ướt mưa, ánh đèn phản chiếu và nhịp sống thành phố về đêm.',
  tenAnh: 'after-the-rain.jpg',
}
```

**Giải thích:**

- `id`: Giúp phân biệt từng câu chuyện.
- `tieuDe`: Hiển thị tên chính của câu chuyện.
- `phuDe`: Cung cấp nội dung tiếng Việt để người dùng dễ hiểu.
- `danhMuc`: Cho biết chủ đề hình ảnh.
- `moTa`: Nội dung giới thiệu câu chuyện.
- `tenAnh`: Liên kết dữ liệu với hình ảnh tương ứng.

Dữ liệu được xuất bằng `export const DANH_SACH_CAU_CHUYEN` để các màn hình và component có thể import và sử dụng.

**Ảnh minh chứng:**

![Minh chứng dữ liệu câu chuyện](screenshots/01-du-lieu-cau-chuyen.png)

### 4.2. Xây dựng màu sắc giao diện

**Tập tin:** `styles/mauSac.js`

Tạo một tập tin riêng để quản lý màu sắc. Cách làm này giúp giao diện đồng nhất và dễ thay đổi khi cần thiết.

Bảng màu sử dụng:

| Màu sắc | Mã màu | Mục đích |
|---|---|---|
| Đen điện ảnh | #0D0F10 | Nền chính |
| Xám than | #191D20 | Nền phụ |
| Xám đậm | #292E32 | Nền thẻ |
| Trắng ngà | #F2F0EA | Nội dung chính |
| Xám bạc | #92989B | Nội dung phụ |
| Cam trầm | #D77A48 | Màu nhấn |
| Vàng ấm | #D5B477 | Chi tiết trang trí |

Các màn hình import bảng màu từ `mauSac.js` để sử dụng thay vì khai báo lại nhiều lần.

**Ảnh minh chứng:**

![Minh chứng bảng màu](screenshots/02-bang-mau.png)

### 4.3. Xây dựng các Component

Các component được tách riêng nhằm tránh lặp lại code và giúp quản lý giao diện dễ dàng hơn.

#### a. Component TheCauChuyen

**Tập tin:** `components/TheCauChuyen.js`

Component này dùng để hiển thị một câu chuyện dưới dạng thẻ. Mỗi thẻ có hình ảnh, tiêu đề, tiêu đề phụ và danh mục.

Các nội dung được truyền vào component thông qua `props`.

Ví dụ cách sử dụng:

```jsx
<TheCauChuyen
  item={item}
  onPress={() => onChonCauChuyen(item)}
/>
```

Giải thích:

- `TheCauChuyen`: Gọi component hiển thị thẻ câu chuyện.
- `item`: Truyền dữ liệu của câu chuyện cần hiển thị.
- `onPress`: Xử lý sự kiện khi người dùng nhấn vào thẻ.
- `onChonCauChuyen(item)`: Gửi câu chuyện được chọn đến hàm xử lý.

**Ảnh minh chứng:**

![Component thẻ câu chuyện](screenshots/03-component-the-cau-chuyen.png)

#### b. Component AnhNoiBat

**Tập tin:** `components/AnhNoiBat.js`

Component này dùng để hiển thị hình ảnh nổi bật trên màn hình trang chủ.

Thành phần nhận dữ liệu câu chuyện và sự kiện nhấn từ màn hình cha. Khi người dùng nhấn vào hình ảnh, ứng dụng sẽ mở màn hình chi tiết tương ứng.

**Ảnh minh chứng:**

![Component ảnh nổi bật](screenshots/04-component-anh-noi-bat.png)

#### c. Component NutQuayLai

**Tập tin:** `components/NutQuayLai.js`

Component này tạo nút quay lại, được sử dụng trong màn hình chi tiết.

Khi nhấn nút, ứng dụng sử dụng chức năng điều hướng để trở về màn hình trước đó.

**Ảnh minh chứng:**

![Component nút quay lại](screenshots/05-component-nut-quay-lai.png)

## 5. Xây dựng các màn hình

### 5.1. HomeScreen – Trang chủ

**Tập tin:** `screens/HomeScreen.js`

Đây là màn hình đầu tiên khi người dùng mở ứng dụng.

Các thành phần chính:

- Tên thương hiệu FRAMELOG.
- Thông điệp Streets have stories.
- Hình ảnh câu chuyện nổi bật.
- Khu vực giới thiệu các câu chuyện.
- Nút xem toàn bộ danh sách.

Màn hình sử dụng các component đã xây dựng để hiển thị nội dung.

**Ảnh giao diện:**

![Giao diện trang chủ](screenshots/06-home-screen.png)

### 5.2. ListScreen – Danh sách câu chuyện

**Tập tin:** `screens/ListScreen.js`

Màn hình này hiển thị danh sách các câu chuyện được lấy từ `DANH_SACH_CAU_CHUYEN`.

Dữ liệu được duyệt để tạo các thẻ câu chuyện. Khi người dùng chọn một thẻ, ứng dụng chuyển sang màn hình chi tiết và truyền dữ liệu của câu chuyện được chọn.

Các chức năng:

- Hiển thị danh sách sáu câu chuyện.
- Hiển thị ảnh và tiêu đề từng câu chuyện.
- Cho phép chọn câu chuyện để xem chi tiết.

**Ảnh giao diện:**

![Giao diện danh sách](screenshots/07-list-screen.png)

### 5.3. DetailScreen – Chi tiết câu chuyện

**Tập tin:** `screens/DetailScreen.js`

Màn hình này hiển thị thông tin của câu chuyện mà người dùng đã chọn.

Nội dung bao gồm:

- Hình ảnh câu chuyện.
- Tiêu đề chính.
- Tiêu đề phụ.
- Danh mục.
- Nội dung mô tả.

Dữ liệu được nhận từ màn hình trước thông qua tham số điều hướng.

**Ảnh giao diện:**

![Giao diện chi tiết](screenshots/08-detail-screen.png)

## 6. Thiết lập Stack Navigation

### 6.1. Tập tin App.js

Tập tin `App.js` là nơi khởi chạy ứng dụng và kết nối hệ thống điều hướng.

`NavigationContainer` được sử dụng để quản lý trạng thái điều hướng của ứng dụng.

### 6.2. Tập tin DieuHuong.js

**Tập tin:** `navigation/DieuHuong.js`

Sử dụng Stack Navigation để chuyển đổi giữa ba màn hình:

- HomeScreen
- ListScreen
- DetailScreen

Các bước hoạt động:

1. Người dùng mở ứng dụng và hiển thị HomeScreen.
2. Người dùng chọn xem danh sách để chuyển sang ListScreen.
3. Người dùng nhấn một câu chuyện trong danh sách.
4. Ứng dụng chuyển sang DetailScreen và truyền dữ liệu câu chuyện được chọn.
5. Người dùng nhấn nút quay lại để trở về màn hình trước.

**Sơ đồ điều hướng:**

```text
HomeScreen
    |
    | Xem tất cả
    v
ListScreen
    |
    | Chọn câu chuyện
    v
DetailScreen
    |
    | Quay lại
    v
ListScreen
```

**Ảnh minh chứng:**

![Minh chứng Stack Navigation](screenshots/09-stack-navigation.png)

## 7. Kết quả thực hiện

Sau khi hoàn thành, ứng dụng có các chức năng:

| STT | Chức năng | Kết quả |
|---|---|---|
| 1 | Hiển thị trang chủ | Hoàn thành |
| 2 | Hiển thị danh sách câu chuyện | Hoàn thành |
| 3 | Chọn câu chuyện | Hoàn thành |
| 4 | Hiển thị nội dung chi tiết | Hoàn thành |
| 5 | Quay lại màn hình trước | Hoàn thành |
| 6 | Sử dụng Stack Navigation | Hoàn thành |
| 7 | Sử dụng component tái sử dụng | Hoàn thành |

## 8. Tổng kết

Thông qua bài tập này, em đã thực hành xây dựng ứng dụng React Native có nhiều màn hình và sử dụng Stack Navigation để chuyển đổi giữa các màn hình.

Ngoài ra, em đã làm quen với cách chia nhỏ giao diện thành các component, quản lý dữ liệu riêng trong thư mục `data`, quản lý màu sắc trong thư mục `styles` và sử dụng hình ảnh từ thư mục `assets`.

Việc tổ chức mã nguồn thành nhiều thư mục giúp chương trình dễ theo dõi, chỉnh sửa và mở rộng hơn so với việc viết toàn bộ giao diện trong một tập tin.

---

**Sinh viên thực hiện:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Mã sinh viên:** CDCNTT18B09  
**Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang
