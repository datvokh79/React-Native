# BÀI TẬP 3 – ỨNG DỤNG QUẢN LÝ SINH VIÊN

**Tên ứng dụng:** CLASSROOM DESK – Student Manager  
**Tên bài nộp trên Expo:** StudentApp  
**Sinh viên thực hiện:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Công nghệ:** React Native, Expo, JavaScript, SQLite

---

## 1. Giới thiệu đề tài

Trong bài tập này, em xây dựng một ứng dụng quản lý sinh viên trên nền tảng React Native bằng Expo. Ứng dụng có tên **CLASSROOM DESK – Student Manager**, được thiết kế để hỗ trợ quản lý thông tin lớp học và sinh viên trên thiết bị di động.

Ứng dụng sử dụng cơ sở dữ liệu SQLite để lưu trữ dữ liệu trực tiếp trên thiết bị. Thông tin lớp học và sinh viên được lưu lại trong cơ sở dữ liệu, vì vậy dữ liệu không bị mất khi đóng và mở lại ứng dụng thông thường.

Trong quá trình thực hiện, em chia mã nguồn thành nhiều thư mục như `screens`, `components`, `database`, `hooks` và `utils`. Mỗi thư mục đảm nhiệm một công việc riêng, giúp chương trình dễ theo dõi, chỉnh sửa và bổ sung chức năng.

### Mục tiêu thực hiện

- Xây dựng giao diện quản lý sinh viên bằng React Native.
- Tạo và quản lý cơ sở dữ liệu SQLite.
- Thực hiện thêm, sửa, xóa thông tin lớp học.
- Thực hiện thêm, sửa, xóa và xem thông tin sinh viên.
- Tìm kiếm sinh viên theo mã hoặc họ tên.
- Lọc danh sách sinh viên theo lớp học.
- Sắp xếp danh sách theo họ tên hoặc điểm số.
- Thống kê số lượng sinh viên và điểm trung bình theo lớp.
- Kiểm tra dữ liệu đầu vào trước khi lưu vào cơ sở dữ liệu.
- Tổ chức mã nguồn thành các thành phần riêng biệt để dễ quản lý.

---

## 2. Thông tin ứng dụng và đường dẫn

- **Tên bài nộp:** StudentApp
- **Tên ứng dụng:** CLASSROOM DESK – Student Manager
- **Nền tảng:** Expo Snack
- **Link ứng dụng:** [CLASSROOM DESK – StudentApp](https://snack.expo.dev/@tiendatkh79/notebookapp)

Ứng dụng được xây dựng và chạy thử trên Expo Snack. Người dùng có thể mở đường dẫn để xem mã nguồn và chạy thử ứng dụng trên môi trường được hỗ trợ.

---

## 3. Công nghệ và thư viện sử dụng

| Công nghệ / thư viện | Mục đích sử dụng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng di động bằng các component. |
| Expo | Hỗ trợ phát triển, chạy thử và quản lý dự án React Native. |
| JavaScript | Xử lý chức năng, dữ liệu và các thao tác của ứng dụng. |
| expo-sqlite | Tạo, kết nối và thao tác với cơ sở dữ liệu SQLite. |
| react-native-paper | Cung cấp môi trường sử dụng các thành phần giao diện. |
| @expo/vector-icons | Hiển thị biểu tượng tại các nút chức năng và thanh điều hướng. |
| react-native-svg | Vẽ biểu đồ thống kê bằng các thành phần đồ họa SVG. |
| react-native-safe-area-context | Hỗ trợ xử lý vùng an toàn trên màn hình điện thoại. |

### Các thư viện khai báo trong package.json

```json
{
  "dependencies": {
    "expo-sqlite": "~13.4.0",
    "expo-sqlite/next": "~13.4.0",
    "react-native-svg": "14.1.0",
    "@expo/vector-icons": "^14.0.0",
    "react-native-paper": "4.9.2",
    "react-native-safe-area-context": "4.8.2"
  }
}
```

Các thư viện trên được sử dụng để xây dựng giao diện, kết nối cơ sở dữ liệu và hỗ trợ hiển thị biểu đồ.

**Lưu ý:** Dự án sử dụng Expo SDK 50 và đường dẫn import `expo-sqlite/next` theo cấu hình đã thiết lập trên Expo Snack.

---

## 4. Cấu trúc thư mục chương trình

Trong quá trình thực hiện, em chia mã nguồn thành các thư mục riêng để tránh việc tập trung toàn bộ giao diện và xử lý dữ liệu trong một tập tin.

Cấu trúc dự án hiện tại trên Expo Snack:

```text
Project/
│
├── assets/
│
├── components/
│   ├── AssetExample.js
│   ├── BangDiem.js
│   ├── ThanhTimKiem.js
│   ├── TheLopHoc.js
│   └── TheSinhVien.js
│
├── database/
│   ├── ketNoi.js
│   ├── khoiTaoCSDL.js
│   ├── lopHocDB.js
│   ├── sinhVienDB.js
│   └── thongKeDB.js
│
├── hooks/
│   ├── useLopHoc.js
│   └── useSinhVien.js
│
├── screens/
│   ├── ChiTietSinhVien.js
│   ├── DanhSachLop.js
│   ├── DanhSachSinhVien.js
│   ├── FormLopHoc.js
│   ├── FormSinhVien.js
│   ├── ThongKe.js
│   └── TongQuan.js
│
├── utils/
│   ├── dinhDang.js
│   ├── kiemTraDuLieu.js
│   └── mauSac.js
│
├── App.js
├── package.json
└── README.md
```

### 4.1. Thư mục assets

Dùng để lưu trữ tài nguyên của ứng dụng như hình ảnh và các tập tin hỗ trợ giao diện.

### 4.2. Thư mục components

Chứa các thành phần giao diện được tách riêng để có thể sử dụng lại trong nhiều màn hình.

| Tập tin | Chức năng |
|---|---|
| AssetExample.js | Component mẫu được tạo trong môi trường Expo Snack. |
| BangDiem.js | Vẽ biểu đồ điểm trung bình theo từng lớp học. |
| ThanhTimKiem.js | Thành phần nhập từ khóa tìm kiếm. |
| TheLopHoc.js | Hiển thị thông tin tóm tắt của một lớp học. |
| TheSinhVien.js | Hiển thị thông tin tóm tắt của một sinh viên. |

Việc tách component giúp giao diện được chia thành những phần nhỏ hơn. Khi cần thay đổi cách hiển thị thẻ lớp hoặc thẻ sinh viên, em chỉ cần chỉnh sửa component tương ứng.

### 4.3. Thư mục database

Chứa các tập tin kết nối, khởi tạo và xử lý dữ liệu SQLite.

| Tập tin | Chức năng |
|---|---|
| ketNoi.js | Mở và quản lý kết nối cơ sở dữ liệu SQLite. |
| khoiTaoCSDL.js | Tạo các bảng và thiết lập ràng buộc dữ liệu. |
| lopHocDB.js | Thực hiện các thao tác dữ liệu liên quan đến lớp học. |
| sinhVienDB.js | Thực hiện các thao tác dữ liệu liên quan đến sinh viên. |
| thongKeDB.js | Truy vấn và tổng hợp dữ liệu phục vụ thống kê. |

### 4.4. Thư mục hooks

Chứa các Custom Hook dùng để quản lý trạng thái và kết nối dữ liệu với giao diện.

| Tập tin | Chức năng |
|---|---|
| useLopHoc.js | Quản lý danh sách lớp học, trạng thái tải dữ liệu và các thao tác thêm, sửa, xóa. |
| useSinhVien.js | Quản lý danh sách sinh viên, tìm kiếm, lọc, sắp xếp và các thao tác dữ liệu. |

### 4.5. Thư mục screens

Chứa các màn hình chức năng chính của ứng dụng.

| Tập tin | Chức năng |
|---|---|
| TongQuan.js | Màn hình tổng quan hệ thống. |
| DanhSachLop.js | Hiển thị và quản lý danh sách lớp học. |
| DanhSachSinhVien.js | Hiển thị và quản lý danh sách sinh viên. |
| ChiTietSinhVien.js | Hiển thị thông tin chi tiết của sinh viên. |
| FormLopHoc.js | Biểu mẫu thêm và chỉnh sửa lớp học. |
| FormSinhVien.js | Biểu mẫu thêm và chỉnh sửa sinh viên. |
| ThongKe.js | Hiển thị số liệu và biểu đồ thống kê. |

### 4.6. Thư mục utils

Chứa các tập tin hỗ trợ dùng chung trong chương trình.

| Tập tin | Chức năng |
|---|---|
| dinhDang.js | Định dạng điểm số, số lượng, ngày tháng, viết tắt họ tên và xếp loại học tập. |
| kiemTraDuLieu.js | Kiểm tra tính hợp lệ của dữ liệu nhập vào. |
| mauSac.js | Quản lý bảng màu sử dụng trong giao diện. |

### 4.7. Các tập tin ở thư mục gốc

- `App.js`: Tập tin chính, khởi chạy ứng dụng, khởi tạo SQLite và điều hướng giữa các màn hình.
- `package.json`: Khai báo các thư viện và phiên bản dependency của dự án.
- `README.md`: Tài liệu giới thiệu, mô tả cấu trúc, chức năng và quá trình thực hiện ứng dụng.

---

## 5. Thiết kế cơ sở dữ liệu SQLite

Ứng dụng sử dụng SQLite để lưu trữ thông tin trực tiếp trên thiết bị.

**Tên cơ sở dữ liệu:**

```text
classroom_desk.db
```

Cơ sở dữ liệu gồm hai bảng chính là `classes` và `students`.

### 5.1. Bảng classes

Bảng `classes` dùng để lưu thông tin các lớp học.

| Tên trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| id | INTEGER | Mã lớp, khóa chính và tự tăng. |
| name | TEXT | Tên lớp học, không được trùng nhau. |

### 5.2. Bảng students

Bảng `students` dùng để lưu thông tin sinh viên.

| Tên trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| id | INTEGER | Mã sinh viên trong cơ sở dữ liệu, khóa chính và tự tăng. |
| class_id | INTEGER | Mã lớp liên kết với bảng classes. |
| code | TEXT | Mã sinh viên, không được trùng nhau. |
| fullname | TEXT | Họ và tên sinh viên. |
| email | TEXT | Địa chỉ email. |
| phone | TEXT | Số điện thoại. |
| score | REAL | Điểm số của sinh viên, từ 0 đến 10. |

### 5.3. Mối quan hệ giữa hai bảng

Hai bảng `classes` và `students` có quan hệ một - nhiều.

- Một lớp học có thể có nhiều sinh viên.
- Mỗi sinh viên chỉ thuộc một lớp học.
- Trường `class_id` trong bảng `students` là khóa ngoại tham chiếu đến trường `id` trong bảng `classes`.

Sơ đồ quan hệ:

```text
classes
-------
id (PK)
name
   |
   | 1 - N
   |
students
--------
id (PK)
class_id (FK)
code
fullname
email
phone
score
```

### 5.4. Các ràng buộc dữ liệu

Trong quá trình tạo bảng, chương trình sử dụng các ràng buộc để hạn chế dữ liệu không hợp lệ:

- Tên lớp không được trùng nhau.
- Mã sinh viên không được trùng nhau.
- Điểm số phải nằm trong khoảng từ 0 đến 10.
- Mỗi sinh viên phải liên kết với một lớp học hợp lệ.
- Không thể xóa lớp khi lớp vẫn còn sinh viên.
- Bật kiểm tra khóa ngoại bằng `PRAGMA foreign_keys = ON`.

### 5.5. Lưu trữ dữ liệu

Chương trình sử dụng câu lệnh `CREATE TABLE IF NOT EXISTS` để chỉ tạo bảng khi bảng chưa tồn tại.

Nhờ vậy, mỗi lần mở ứng dụng, chương trình không tạo lại bảng và không xóa dữ liệu đã lưu trước đó.

---

## 6. Giải thích các tập tin code chính

### 6.1. App.js – Thành phần chính của ứng dụng

Đây là tập tin được Expo sử dụng để khởi chạy ứng dụng.

Trong `App.js`, em sử dụng các thành phần và React Hook như:

- `useState`: Lưu trạng thái tab hiện tại, trạng thái khởi tạo và thông báo lỗi.
- `useEffect`: Gọi hàm khởi tạo cơ sở dữ liệu khi ứng dụng bắt đầu chạy.
- `StatusBar`: Điều chỉnh màu chữ và màu nền thanh trạng thái.
- `TouchableOpacity`: Tạo các nút có thể nhấn.
- `ActivityIndicator`: Hiển thị trạng thái chờ trong quá trình khởi tạo dữ liệu.
- `PaperProvider`: Cung cấp môi trường sử dụng các thành phần của React Native Paper.
- `Ionicons`, `MaterialCommunityIcons`: Hiển thị biểu tượng trong giao diện.

**Hàm `khoiTaoDuLieu()`**

Hàm này gọi `khoiTaoCSDL()` để mở và chuẩn bị cơ sở dữ liệu SQLite.

Trong quá trình thực hiện, chương trình sử dụng `try...catch` để xử lý lỗi. Nếu khởi tạo thành công, ứng dụng chuyển sang màn hình chính. Nếu xảy ra lỗi, ứng dụng hiển thị thông báo và cho phép người dùng thử lại.

**Hàm `hienThiManHinh()`**

Sử dụng câu lệnh `switch` để xác định màn hình cần hiển thị dựa trên tab đang được chọn.

Ứng dụng có bốn tab điều hướng:

1. Tổng quan.
2. Lớp học.
3. Sinh viên.
4. Thống kê.

**Các đoạn code nên minh họa:**

- Khai báo mảng `cacTab`.
- Hàm `khoiTaoDuLieu()`.
- Hàm `hienThiManHinh()`.
- Phần tạo thanh điều hướng phía dưới.

### 6.2. database/ketNoi.js – Kết nối SQLite

Tập tin này chịu trách nhiệm mở và quản lý kết nối cơ sở dữ liệu SQLite.

Hàm `moCSDL()` kiểm tra kết nối đã tồn tại hay chưa. Nếu đã có kết nối thì sử dụng lại, tránh mở nhiều kết nối không cần thiết.

Chương trình sử dụng:

```javascript
const db = await SQLite.openDatabaseAsync(TEN_CSDL);
```

Để mở cơ sở dữ liệu theo phương thức bất đồng bộ.

Sau khi kết nối, chương trình thực hiện:

```javascript
await db.execAsync('PRAGMA foreign_keys = ON;');
```

Câu lệnh này bật chức năng kiểm tra khóa ngoại để bảo đảm mối liên kết giữa bảng lớp học và sinh viên được thực hiện đúng.

### 6.3. database/khoiTaoCSDL.js – Khởi tạo bảng dữ liệu

Tập tin này tạo hai bảng `classes` và `students` bằng câu lệnh SQL:

```sql
CREATE TABLE IF NOT EXISTS
```

Các bảng được tạo khi chưa tồn tại. Điều này giúp dữ liệu đã lưu không bị xóa mỗi lần mở ứng dụng.

Ngoài ra, chương trình tạo thêm chỉ mục cho trường `class_id` và `fullname` nhằm hỗ trợ các thao tác tìm kiếm và lọc dữ liệu.

### 6.4. database/lopHocDB.js – Xử lý dữ liệu lớp học

Tập tin này chứa các câu truy vấn liên quan đến bảng `classes`.

Các hàm chính:

- `layDanhSachLop()`: Lấy danh sách lớp học và số lượng sinh viên của từng lớp.
- `themLop()`: Thêm một lớp học mới.
- `capNhatLop()`: Cập nhật tên lớp.
- `xoaLop()`: Kiểm tra và xóa lớp học khi lớp không còn sinh viên.

Khi lấy danh sách lớp, chương trình sử dụng `LEFT JOIN` để kết hợp thông tin lớp học với số lượng sinh viên tương ứng.

Các câu truy vấn sử dụng tham số `?` để truyền dữ liệu vào SQL, hạn chế việc ghép trực tiếp dữ liệu người dùng vào câu truy vấn.

### 6.5. database/sinhVienDB.js – Xử lý dữ liệu sinh viên

Đây là tập tin thực hiện các thao tác với bảng `students`.

Các chức năng chính:

- `layDanhSachSinhVien()`: Lấy danh sách sinh viên và thông tin lớp tương ứng.
- `themSinhVien()`: Thêm sinh viên vào cơ sở dữ liệu.
- `capNhatSinhVien()`: Cập nhật thông tin sinh viên.
- `xoaSinhVien()`: Xóa sinh viên.
- `timKiemSinhVien()`: Tìm kiếm theo mã sinh viên hoặc họ tên.
- `locTheoLop()`: Lọc sinh viên theo lớp.
- `sapXepSinhVien()`: Sắp xếp danh sách theo các trường được cho phép.

Khi thêm hoặc sửa sinh viên, chương trình kiểm tra các thông tin bắt buộc, định dạng email, số điện thoại và giới hạn điểm số.

Đối với chức năng sắp xếp, chương trình giới hạn các tên cột được phép sử dụng và thứ tự sắp xếp `ASC`, `DESC`, tránh đưa trực tiếp nội dung không kiểm soát vào câu truy vấn SQL.

### 6.6. database/thongKeDB.js – Truy vấn thống kê

Tập tin này thực hiện các câu truy vấn phục vụ màn hình thống kê.

Các hàm chính:

- `layThongKeTongQuan()`: Lấy tổng số lớp, tổng số sinh viên và điểm trung bình chung.
- `layThongKeTheoLop()`: Thống kê số lượng sinh viên và điểm trung bình của từng lớp.
- `layThongKeHocLuc()`: Phân loại kết quả học tập theo điểm số.
- `layDiemTrungBinhTheoLop()`: Lấy điểm trung bình từng lớp để hiển thị biểu đồ.

Các truy vấn sử dụng những hàm tổng hợp SQL như `COUNT()`, `AVG()`, `GROUP BY` và `CASE WHEN`.

### 6.7. hooks/useLopHoc.js – Quản lý dữ liệu lớp học

Custom Hook `useLopHoc()` kết nối phần giao diện với các hàm xử lý dữ liệu lớp học.

Hook sử dụng `useState` để quản lý:

- Danh sách lớp học.
- Trạng thái đang tải dữ liệu.
- Thông báo lỗi.

Các hàm chính:

- `taiDanhSach()`: Tải lại danh sách lớp học.
- `themMoi()`: Thêm lớp mới.
- `capNhat()`: Cập nhật thông tin lớp.
- `xoa()`: Xóa lớp học.

Các thao tác được gọi thông qua những hàm trong `lopHocDB.js`. Nhờ đó, màn hình lớp học không cần viết lại các câu truy vấn SQL.

### 6.8. hooks/useSinhVien.js – Quản lý dữ liệu sinh viên

Custom Hook `useSinhVien()` quản lý danh sách sinh viên và các trạng thái liên quan.

Các trạng thái chính gồm:

- Danh sách sinh viên.
- Từ khóa tìm kiếm.
- Lớp đang được chọn.
- Cột sắp xếp.
- Thứ tự sắp xếp.

Hook cung cấp các hàm tìm kiếm, lọc, sắp xếp, thêm, sửa và xóa sinh viên.

Việc sử dụng Hook giúp màn hình quản lý sinh viên tập trung vào hiển thị và xử lý thao tác của người dùng, còn phần quản lý dữ liệu được tách riêng.

### 6.9. utils/kiemTraDuLieu.js – Kiểm tra dữ liệu

Tập tin này chứa các hàm kiểm tra dữ liệu trước khi lưu.

**Hàm `kiemTraLop()`**

Kiểm tra tên lớp có được nhập hay không và có nằm trong độ dài cho phép hay không.

**Hàm `kiemTraSinhVien()`**

Kiểm tra các thông tin:

- Mã sinh viên.
- Họ tên.
- Email.
- Số điện thoại.
- Lớp học.
- Điểm số.

Kết quả kiểm tra được trả về dưới dạng đối tượng gồm trạng thái hợp lệ, thông báo và trường dữ liệu bị lỗi.

Việc kiểm tra trước khi lưu giúp hạn chế dữ liệu thiếu hoặc sai định dạng trong cơ sở dữ liệu.

### 6.10. utils/dinhDang.js – Định dạng thông tin

Tập tin `dinhDang.js` chứa các hàm hỗ trợ xử lý và định dạng dữ liệu trước khi hiển thị lên giao diện.

Các hàm hiện có:

- `dinhDangDiem(diem)`: Chuyển điểm số về dạng có một chữ số thập phân. Nếu dữ liệu chưa có hoặc không hợp lệ, hiển thị "Chưa có điểm".
- `dinhDangSoLuong(soLuong)`: Định dạng số lượng theo cách hiển thị số của Việt Nam.
- `dinhDangNgay(ngay)`: Chuyển ngày tháng sang định dạng ngày/tháng/năm.
- `vietTatTen(hoTen)`: Lấy chữ viết tắt từ họ tên để sử dụng làm avatar.
- `layChuCaiDau(hoTen)`: Gọi lại hàm `vietTatTen()` để tương thích với cách gọi trong component `TheSinhVien.js`.
- `xepLoaiHocTap(diem)`: Xếp loại học tập theo điểm số.
- `xepLoai(diem)`: Gọi lại hàm `xepLoaiHocTap()` để tương thích với cách gọi trong component.

Quy tắc xếp loại học tập:

| Điểm số | Xếp loại |
|---|---|
| Từ 8.5 đến 10 | Giỏi |
| Từ 7 đến dưới 8.5 | Khá |
| Từ 5 đến dưới 7 | Trung bình |
| Dưới 5 | Yếu |

Hai hàm `layChuCaiDau()` và `xepLoai()` được bổ sung để thống nhất cách sử dụng giữa các tập tin, tránh lỗi khi component gọi một tên hàm chưa được khai báo.

### 6.11. utils/mauSac.js – Quản lý màu sắc

Tập tin này lưu các mã màu sử dụng trong ứng dụng.

Giao diện CLASSROOM DESK sử dụng tông xanh navy kết hợp xanh ngọc, nền sáng và các thẻ nội dung màu trắng.

Việc lưu màu sắc tập trung trong một tập tin giúp giao diện thống nhất và dễ thay đổi khi cần thiết.

---

## 7. Giải thích các màn hình và component

### 7.1. Màn hình Tổng quan – TongQuan.js

Màn hình tổng quan là nơi hiển thị thông tin khái quát của hệ thống.

Các nội dung chính:

- Tổng số lớp học.
- Tổng số sinh viên.
- Điểm trung bình.
- Các lối tắt chuyển đến chức năng lớp học, sinh viên và thống kê.

Màn hình lấy dữ liệu từ các hàm thống kê trong `thongKeDB.js` và hiển thị thông qua các thẻ thông tin.

### 7.2. Màn hình Danh sách lớp – DanhSachLop.js

Màn hình này cho phép quản lý các lớp học.

Các chức năng:

- Hiển thị danh sách lớp.
- Tìm kiếm lớp học.
- Thêm lớp mới.
- Chỉnh sửa tên lớp.
- Xóa lớp học.
- Hiển thị số lượng sinh viên thuộc từng lớp.

Khi người dùng chọn xóa lớp, chương trình hiển thị hộp thoại xác nhận. Nếu lớp vẫn có sinh viên, thao tác xóa sẽ bị từ chối để bảo đảm dữ liệu liên kết không bị ảnh hưởng.

Dữ liệu được lấy và cập nhật thông qua Hook `useLopHoc()`.

### 7.3. Màn hình Danh sách sinh viên – DanhSachSinhVien.js

Đây là màn hình quản lý thông tin sinh viên.

Người dùng có thể:

- Xem danh sách sinh viên.
- Tìm kiếm theo mã sinh viên hoặc họ tên.
- Lọc theo lớp học.
- Sắp xếp theo họ tên hoặc điểm số.
- Thêm sinh viên.
- Chỉnh sửa thông tin.
- Xóa sinh viên.
- Mở trang chi tiết sinh viên.

Danh sách được hiển thị thông qua component `TheSinhVien.js`. Các thao tác dữ liệu được kết nối với Hook `useSinhVien()`.

### 7.4. Màn hình FormLopHoc.js

Màn hình biểu mẫu được sử dụng khi thêm mới hoặc chỉnh sửa lớp học.

Người dùng nhập tên lớp, sau đó chương trình kiểm tra dữ liệu trước khi gọi hàm lưu.

Nếu dữ liệu không hợp lệ, thông báo lỗi sẽ được hiển thị để người dùng chỉnh sửa.

### 7.5. Màn hình FormSinhVien.js

Biểu mẫu sinh viên gồm các trường:

- Mã sinh viên.
- Họ và tên.
- Email.
- Số điện thoại.
- Lớp học.
- Điểm số.

Khi lưu, chương trình kiểm tra dữ liệu đầu vào và gửi thông tin đến các hàm xử lý trong `sinhVienDB.js`.

Biểu mẫu được sử dụng chung cho cả trường hợp thêm mới và chỉnh sửa sinh viên.

### 7.6. Màn hình ChiTietSinhVien.js

Màn hình này hiển thị thông tin chi tiết của một sinh viên được chọn.

Các thông tin gồm mã sinh viên, họ tên, email, số điện thoại, lớp học và điểm số.

Ngoài ra, điểm số được sử dụng để xác định mức xếp loại học lực thông qua các hàm định dạng trong `dinhDang.js`.

### 7.7. Màn hình ThongKe.js

Màn hình thống kê tổng hợp dữ liệu từ SQLite.

Nội dung gồm:

- Tổng số lớp.
- Tổng số sinh viên.
- Điểm trung bình chung.
- Số lượng sinh viên theo từng mức học lực.
- Điểm trung bình của từng lớp.

Biểu đồ được xây dựng bằng `react-native-svg`, giúp hiển thị dữ liệu trực quan thay vì chỉ sử dụng các con số.

### 7.8. Các component giao diện

Các component được tách riêng để có thể sử dụng lại trong những màn hình cần thiết.

| Component | Chức năng |
|---|---|
| TheLopHoc.js | Hiển thị thông tin một lớp học, số lượng sinh viên và các nút thao tác. |
| TheSinhVien.js | Hiển thị thông tin tóm tắt của một sinh viên. |
| ThanhTimKiem.js | Nhận từ khóa tìm kiếm từ người dùng. |
| BangDiem.js | Vẽ biểu đồ điểm trung bình theo lớp. |
| AssetExample.js | Component mẫu có sẵn trong môi trường Expo Snack. |

**Component TheLopHoc.js**

Nhận dữ liệu lớp học thông qua props `lop`. Component sử dụng dữ liệu được truyền vào để hiển thị tên lớp, mã lớp và số lượng sinh viên.

Ngoài ra, component nhận các hàm xử lý như `onSua` và `onXoa` để thực hiện thao tác chỉnh sửa hoặc xóa lớp.

**Component TheSinhVien.js**

Nhận thông tin sinh viên thông qua props. Component sử dụng các hàm trong `dinhDang.js` để tạo chữ viết tắt avatar, định dạng điểm và xác định xếp loại học tập.

**Component BangDiem.js**

Sử dụng thư viện `react-native-svg` để tạo biểu đồ bằng các thành phần SVG. Dữ liệu điểm trung bình được truyền từ màn hình thống kê vào component để vẽ các cột biểu đồ tương ứng.

---

## 8. Thiết kế giao diện ứng dụng

Giao diện được thiết kế theo phong cách quản lý học tập hiện đại với tên gọi CLASSROOM DESK.

### 8.1. Màu sắc sử dụng

| Màu sắc | Mã màu | Vai trò |
|---|---|---|
| Xanh navy | #102B4E | Màu nhận diện chính. |
| Navy đậm | #09213F | Thanh tiêu đề. |
| Xanh ngọc | #20B9B0 | Màu nhấn. |
| Nền sáng | #F3F6FA | Nền các màn hình. |
| Trắng | #FFFFFF | Nền thẻ thông tin. |
| Màu chữ | #1E293B | Nội dung chính. |
| Chữ phụ | #78879A | Thông tin bổ sung. |

### 8.2. Thanh điều hướng

Ứng dụng sử dụng thanh điều hướng phía dưới gồm bốn mục:

- **Tổng quan:** Hiển thị thông tin chung.
- **Lớp học:** Quản lý danh sách lớp.
- **Sinh viên:** Quản lý thông tin sinh viên.
- **Thống kê:** Theo dõi kết quả học tập.

Các biểu tượng được sử dụng từ thư viện `@expo/vector-icons`.

### 8.3. Hiển thị trên điện thoại

Ứng dụng có thanh tiêu đề, khu vực nội dung và thanh điều hướng phía dưới.

Các thành phần được bố trí theo chiều dọc, sử dụng vùng an toàn của thiết bị để hạn chế tình trạng nội dung bị thanh trạng thái hoặc thanh điều hướng hệ thống che khuất.

Đối với những màn hình có nhiều dữ liệu, nội dung được bố trí để có thể cuộn và xem đầy đủ.

---

## 9. Hình ảnh quá trình xây dựng và kết quả giao diện

Phần này sử dụng ảnh chụp thực tế từ Expo Snack và ứng dụng sau khi chạy. Các ảnh được lưu trong thư mục `images` cùng cấp với tập tin README.

### 9.1. Cấu trúc và khởi tạo ứng dụng

**Hình 1 – Cấu trúc các thư mục và tập tin**

![Cấu trúc dự án](images/cau-truc-du-an.png)

Ảnh thể hiện cách tổ chức mã nguồn thành các thư mục `components`, `database`, `hooks`, `screens` và `utils`.

**Hình 2 – Code khởi tạo SQLite trong App.js**

![Khởi tạo SQLite](images/khoi-tao-sqlite.png)

Ảnh minh họa quá trình gọi hàm khởi tạo cơ sở dữ liệu, xử lý trạng thái chờ và thông báo lỗi khi có sự cố.

### 9.2. Giao diện tổng quan

**Hình 3 – Màn hình Tổng quan**

![Màn hình tổng quan](images/tong-quan.png)

Màn hình hiển thị các thông tin tổng hợp của hệ thống và những lối tắt để chuyển đến các chức năng chính.

### 9.3. Giao diện quản lý lớp học

**Hình 4 – Danh sách lớp học**

![Danh sách lớp học](images/danh-sach-lop.png)

Ảnh minh họa danh sách lớp học, thông tin từng lớp và số lượng sinh viên tương ứng.

**Hình 5 – Biểu mẫu thêm hoặc sửa lớp học**

![Biểu mẫu lớp học](images/form-lop-hoc.png)

Ảnh minh họa biểu mẫu nhập tên lớp và các thao tác lưu hoặc hủy.

### 9.4. Giao diện quản lý sinh viên

**Hình 6 – Danh sách sinh viên**

![Danh sách sinh viên](images/danh-sach-sinh-vien.png)

Ảnh minh họa danh sách sinh viên, thông tin cơ bản và các chức năng tìm kiếm, lọc dữ liệu.

**Hình 7 – Biểu mẫu thêm hoặc sửa sinh viên**

![Biểu mẫu sinh viên](images/form-sinh-vien.png)

Ảnh minh họa các trường nhập thông tin sinh viên như mã sinh viên, họ tên, email, số điện thoại, lớp học và điểm số.

**Hình 8 – Chi tiết thông tin sinh viên**

![Chi tiết sinh viên](images/chi-tiet-sinh-vien.png)

Ảnh minh họa màn hình hiển thị thông tin chi tiết của sinh viên được chọn.

### 9.5. Giao diện thống kê

**Hình 9 – Màn hình thống kê kết quả học tập**

![Thống kê](images/thong-ke.png)

Ảnh minh họa các số liệu tổng hợp, biểu đồ phân loại học lực và điểm trung bình theo lớp.

### 9.6. Hình ảnh code các component

**Hình 10 – Component TheLopHoc.js**

![Code component lớp học](images/code-the-lop-hoc.png)

Ảnh minh họa cách khai báo component, nhận props `lop`, hiển thị thông tin lớp học và xử lý các nút thao tác.

**Hình 11 – Component TheSinhVien.js**

![Code component sinh viên](images/code-the-sinh-vien.png)

Ảnh minh họa cách nhận dữ liệu sinh viên, sử dụng các hàm định dạng và hiển thị thông tin trên thẻ sinh viên.

**Hình 12 – Component BangDiem.js**

![Code component biểu đồ](images/code-bang-diem.png)

Ảnh minh họa cách import và sử dụng `react-native-svg` để tạo biểu đồ điểm trung bình theo lớp.

---

## 10. Kiểm tra và kết quả thực hiện

Sau khi hoàn thiện các chức năng, ứng dụng được kiểm tra thông qua những thao tác chính:

| Nội dung kiểm tra | Kết quả cần đạt |
|---|---|
| Khởi tạo cơ sở dữ liệu | Tạo được các bảng SQLite khi chạy ứng dụng lần đầu. |
| Thêm lớp học | Lưu được lớp mới vào cơ sở dữ liệu. |
| Sửa lớp học | Cập nhật được tên lớp. |
| Xóa lớp học | Xóa được lớp không còn sinh viên. |
| Thêm sinh viên | Lưu được thông tin sinh viên hợp lệ. |
| Kiểm tra mã sinh viên | Không cho phép mã sinh viên bị trùng. |
| Sửa sinh viên | Cập nhật được thông tin sinh viên. |
| Xóa sinh viên | Xóa được sinh viên đã chọn. |
| Tìm kiếm | Tìm được sinh viên theo mã hoặc họ tên. |
| Lọc dữ liệu | Hiển thị sinh viên theo lớp được chọn. |
| Sắp xếp | Sắp xếp được theo họ tên hoặc điểm số. |
| Thống kê | Hiển thị số lượng và điểm trung bình từ dữ liệu SQLite. |
| Lưu trữ | Dữ liệu còn tồn tại sau khi đóng và mở lại ứng dụng. |

Ứng dụng được thiết kế để đáp ứng các yêu cầu quản lý dữ liệu lớp học và sinh viên trong phạm vi bài tập.

---

## 11. Kết luận

Qua bài tập này, em đã thực hành xây dựng một ứng dụng quản lý sinh viên bằng React Native và Expo, đồng thời làm quen với việc sử dụng SQLite để lưu trữ và truy vấn dữ liệu trên thiết bị di động.

Trong quá trình thực hiện, em hiểu rõ hơn cách chia chương trình thành các thành phần riêng biệt, cách sử dụng component để tái sử dụng giao diện, cách quản lý trạng thái bằng React Hook và cách kết nối dữ liệu giữa giao diện với cơ sở dữ liệu.

Bên cạnh các chức năng thêm, sửa, xóa, ứng dụng còn có tìm kiếm, lọc, sắp xếp và thống kê. Qua đó, em có thêm kinh nghiệm trong việc tổ chức mã nguồn, kiểm tra dữ liệu và xây dựng một ứng dụng có nhiều chức năng.

---

## 12. Link GitHub nộp bài

- **Repository:** [React-Native – GitHub](https://github.com/datvokh79/React-Native)
- **Thư mục bài tập 3:** [Bai04/Bt03](https://github.com/datvokh79/React-Native/tree/main/Bai04/Bt03)
