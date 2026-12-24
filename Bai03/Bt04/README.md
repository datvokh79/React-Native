# ProfileApp - Campus Passport

**Bài thực hành:** Bt04  
**Sinh viên:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Mã sinh viên:** CDCNTT18B09  

## 1. Link ứng dụng

- Tên ứng dụng: ProfileApp
- Nền tảng: React Native và Expo Snack
- Link Expo: [Mở ứng dụng ProfileApp](https://snack.expo.dev/@tiendatkh79/profileapp)
- Link GitHub: [Xem bài](https://github.com/datvokh79/React-Native)

## 2. Giới thiệu ứng dụng

Trong bài thực hành này, em xây dựng ứng dụng quản lý hồ sơ sinh viên bằng React Native.

Thay vì thiết kế hồ sơ theo dạng thẻ thông tin thông thường, em lựa chọn ý tưởng Campus Passport, lấy cảm hứng từ hình thức của một cuốn hộ chiếu.

Giao diện sử dụng tông màu xanh navy, vàng và kem để tạo cảm giác trang trọng. Các đường hoa văn được sử dụng làm chi tiết trang trí nhằm tạo điểm nhận diện riêng cho ứng dụng.

Ứng dụng cho phép người dùng nhập thông tin sinh viên, chọn ảnh đại diện, lưu hồ sơ và thực hiện chỉnh sửa hoặc xóa hồ sơ khi cần thiết.

## 3. Các chức năng đã thực hiện

- Hiển thị giao diện hộ chiếu sinh viên.
- Thêm hồ sơ sinh viên.
- Chọn ảnh đại diện từ thư viện ảnh.
- Hiển thị thông tin sau khi lưu.
- Chỉnh sửa thông tin và ảnh đại diện.
- Xóa hồ sơ với hộp thoại xác nhận.
- Kiểm tra dữ liệu nhập vào.
- Lưu dữ liệu bằng AsyncStorage.

## 4. Công nghệ sử dụng

| Công nghệ | Mục đích sử dụng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| JavaScript | Xử lý dữ liệu và chức năng |
| Expo Snack | Viết code và chạy thử ứng dụng |
| React Hooks | Quản lý trạng thái và vòng đời |
| AsyncStorage | Lưu hồ sơ trên thiết bị |
| Expo Image Picker | Chọn ảnh đại diện |
| React Native SVG | Tạo hoa văn trang trí |

## 5. Hình ảnh giao diện ứng dụng

### 5.1. Giao diện hồ sơ sinh viên

![Giao diện hồ sơ](./HinhAnh/01_trang_ho_so.png)

Đây là giao diện chính của ứng dụng sau khi hồ sơ được lưu.

Phần trên hiển thị tiêu đề và các chi tiết trang trí theo phong cách hộ chiếu. Phần nội dung hiển thị ảnh đại diện, họ tên, mã sinh viên, lớp, email và sở thích.

Các nút thao tác được bố trí để người dùng có thể chỉnh sửa hoặc xóa hồ sơ.

### 5.2. Giao diện thêm hồ sơ

![Giao diện thêm hồ sơ](./HinhAnh/02_them_ho_so.png)

Khi chưa có hồ sơ, ứng dụng hiển thị trạng thái trống và cho phép người dùng tạo hồ sơ mới.

Sau khi chọn thêm hồ sơ, biểu mẫu nhập thông tin được hiển thị. Các trường nhập được sắp xếp theo thứ tự để dễ thao tác trên điện thoại.

### 5.3. Chọn ảnh đại diện

![Chọn ảnh đại diện](./HinhAnh/03_chon_anh.png)

Người dùng có thể chọn ảnh từ thư viện của thiết bị.

Sau khi chọn, ảnh được hiển thị trên biểu mẫu để người dùng kiểm tra trước khi lưu hồ sơ.

### 5.4. Chỉnh sửa hồ sơ

![Chỉnh sửa hồ sơ](./HinhAnh/04_sua_ho_so.png)

Khi chọn chức năng chỉnh sửa, biểu mẫu hiển thị lại thông tin đã lưu trước đó.

Người dùng có thể thay đổi thông tin hoặc ảnh đại diện mà không cần nhập lại toàn bộ hồ sơ.

### 5.5. Xóa hồ sơ

![Xóa hồ sơ](./HinhAnh/05_xoa_ho_so.png)

Khi người dùng chọn xóa, ứng dụng hiển thị hộp thoại xác nhận.

Việc xác nhận giúp hạn chế trường hợp người dùng vô tình xóa dữ liệu.

## 6. Các component trong ứng dụng

### 6.1. Component HoaVan.js

Component này phụ trách tạo các chi tiết hoa văn trang trí cho giao diện.

Em sử dụng SVG để tạo các đường nét thay vì sử dụng một hình nền cố định. Cách làm này giúp hoa văn có thể thay đổi màu sắc và kích thước theo giao diện.

**Ảnh minh họa trước và sau khi thêm hoa văn:**

![Hoa văn](./HinhAnh/06_hoa_van.png)

Khi đưa component HoaVan vào giao diện, phần nền có thêm các đường nét trang trí, tạo cảm giác gần với thiết kế của một cuốn hộ chiếu.

### 6.2. Component BiaHoChieu.js

Component này xây dựng phần bìa và các chi tiết nhận diện Campus Passport.

Bìa sử dụng màu xanh navy kết hợp với màu vàng để tạo sự tương phản. Hoa văn được đưa vào phần bìa nhằm tăng tính đồng nhất của thiết kế.

![Bìa hộ chiếu](./HinhAnh/07_bia_ho_chieu.png)

Việc tách phần bìa thành component riêng giúp em dễ chỉnh sửa giao diện mà không ảnh hưởng đến phần xử lý hồ sơ.

### 6.3. Component HoSoTrong.js

Component này hiển thị khi ứng dụng chưa có dữ liệu hồ sơ.

Thay vì để màn hình trống, ứng dụng hiển thị nội dung hướng dẫn và nút tạo hồ sơ mới.

![Hồ sơ trống](./HinhAnh/08_ho_so_trong.png)

### 6.4. Component BieuMauHoSo.js

Đây là component phụ trách biểu mẫu nhập thông tin sinh viên.

Biểu mẫu được sử dụng cho cả hai trường hợp thêm mới và chỉnh sửa hồ sơ.

Các thông tin gồm:

- Mã sinh viên.
- Họ và tên.
- Lớp.
- Email.
- Sở thích.
- Ảnh đại diện.

**Đoạn code xử lý dữ liệu nhập:**

```javascript
const [duLieu, setDuLieu] = useState(hoSoBanDau);
```

Trong đó:

- `useState` dùng để lưu trạng thái của biểu mẫu.
- `duLieu` chứa thông tin người dùng đang nhập.
- `setDuLieu` cập nhật dữ liệu khi người dùng thay đổi thông tin.
- `hoSoBanDau` là dữ liệu ban đầu được truyền vào biểu mẫu.

Khi dữ liệu thay đổi, React Native sẽ cập nhật giao diện tương ứng.

**Sự thay đổi giao diện khi thêm chức năng chọn ảnh:**

![Chọn ảnh trong biểu mẫu](./HinhAnh/03_chon_anh.png)

Ban đầu biểu mẫu chỉ có các trường nhập văn bản. Sau khi bổ sung chức năng chọn ảnh, người dùng có thể chọn và xem trước ảnh đại diện.

### 6.5. Component TrangHoSo.js

Component này hiển thị hồ sơ sau khi dữ liệu đã được lưu.

Thông tin được trình bày theo phong cách trang thông tin của hộ chiếu, kết hợp ảnh đại diện và các trường thông tin sinh viên.

![Trang hồ sơ](./HinhAnh/01_trang_ho_so.png)

Khi hồ sơ có ảnh đại diện, giao diện hiển thị ảnh đã chọn. Nếu chưa có ảnh, ứng dụng sử dụng phần hiển thị mặc định.

Component cũng cung cấp các thao tác chỉnh sửa và xóa hồ sơ.

### 6.6. Component HopThoai.js

Component này dùng để hiển thị hộp thoại trong quá trình thao tác với hồ sơ.

Ví dụ, khi người dùng thực hiện thao tác xóa, ứng dụng cần yêu cầu xác nhận trước khi xóa dữ liệu.

![Hộp thoại xác nhận](./HinhAnh/05_xoa_ho_so.png)

Việc tách hộp thoại thành component riêng giúp giao diện chính gọn hơn và có thể tái sử dụng khi cần.

## 7. Giải thích các đoạn code xử lý

### 7.1. Khởi tạo hồ sơ rỗng

File: `utils/KiemTraHoSo.js`

```javascript
export const hoSoRong = {
  maSinhVien: '',
  hoTen: '',
  lop: '',
  email: '',
  soThich: '',
  anhDaiDien: '',
};
```

Đối tượng `hoSoRong` chứa các trường dữ liệu cần thiết của một hồ sơ sinh viên.

Khi tạo hồ sơ mới, các trường được khởi tạo bằng chuỗi rỗng. Điều này giúp biểu mẫu có cấu trúc dữ liệu thống nhất và tránh lỗi khi xử lý các trường chưa có giá trị.

Trường `anhDaiDien` được bổ sung để lưu ảnh đại diện.

### 7.2. Kiểm tra thông tin nhập vào

```javascript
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

  return loi;
}
```

Đây là một phần của hàm kiểm tra hồ sơ.

Hàm nhận đối tượng `hoSo` và tạo đối tượng `loi` để lưu các thông báo tương ứng với từng trường dữ liệu.

Phương thức `trim()` giúp loại bỏ khoảng trắng ở đầu và cuối chuỗi. Nhờ đó, trường hợp người dùng chỉ nhập dấu cách vẫn được xem là chưa nhập thông tin.

Nếu dữ liệu không hợp lệ, hàm trả về thông báo lỗi để biểu mẫu hiển thị cho người dùng.

### 7.3. Kiểm tra định dạng email

```javascript
if (!hoSo.email.trim()) {
  loi.email = 'Vui lòng nhập email.';
} else if (
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    hoSo.email.trim()
  )
) {
  loi.email = 'Email không đúng định dạng.';
}
```

Đoạn code kiểm tra hai trường hợp:

- Người dùng chưa nhập email.
- Người dùng nhập email không đúng định dạng cơ bản.

Biểu thức chính quy được sử dụng để kiểm tra email có phần tên, ký tự @ và phần tên miền phù hợp hay không.

Phương thức `test()` trả về giá trị đúng hoặc sai dựa trên kết quả kiểm tra chuỗi.

### 7.4. Kiểm tra sở thích

```javascript
if (
  !hoSo.soThich
    .split(',')
    .some((s) => s.trim())
) {
  loi.soThich = 'Vui lòng nhập sở thích.';
}
```

Người dùng có thể nhập nhiều sở thích và phân cách bằng dấu phẩy.

Ví dụ:

`Nhiếp ảnh, Du lịch, Lập trình`

- `split(',')` tách chuỗi thành một mảng.
- `some()` kiểm tra xem có ít nhất một phần tử chứa nội dung hay không.
- `trim()` loại bỏ khoảng trắng thừa.

Nếu không có sở thích hợp lệ, ứng dụng hiển thị thông báo yêu cầu nhập dữ liệu.

### 7.5. Chuẩn hóa dữ liệu trước khi lưu

```javascript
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
    anhDaiDien: hoSo.anhDaiDien || '',
  };
}
```

Hàm này giúp dữ liệu được lưu thống nhất hơn.

- Mã sinh viên và lớp được chuyển thành chữ in hoa bằng `toUpperCase()`.
- Họ tên và email được loại bỏ khoảng trắng thừa.
- Sở thích được tách thành mảng, xử lý từng phần tử và ghép lại bằng dấu phẩy.
- `filter(Boolean)` loại bỏ các phần tử rỗng.
- `anhDaiDien` giữ lại dữ liệu ảnh đã chọn. Nếu chưa có ảnh thì sử dụng chuỗi rỗng.

Việc giữ trường `anhDaiDien` trong hàm chuẩn hóa rất quan trọng vì nếu bỏ qua trường này, ảnh có thể không được lưu cùng hồ sơ.

### 7.6. Chọn ảnh đại diện

Ứng dụng sử dụng thư viện `expo-image-picker` để mở thư viện ảnh trên thiết bị.

Sau khi người dùng chọn ảnh, dữ liệu ảnh được đưa vào trạng thái của biểu mẫu. Ảnh được hiển thị để người dùng xem trước và được lưu cùng thông tin hồ sơ.

Trong phiên bản này, ảnh đại diện được lưu dưới dạng Base64 để có thể lưu cùng dữ liệu hồ sơ bằng AsyncStorage.

### 7.7. Lưu trữ hồ sơ

File: `services/LuuHoSo.js`

Ứng dụng sử dụng AsyncStorage để lưu dữ liệu hồ sơ trên thiết bị.

Dữ liệu hồ sơ là một đối tượng JavaScript nên cần chuyển thành chuỗi JSON trước khi lưu.

- `JSON.stringify()` chuyển đối tượng thành chuỗi.
- `JSON.parse()` chuyển chuỗi JSON trở lại đối tượng.
- `AsyncStorage.setItem()` lưu dữ liệu.
- `AsyncStorage.getItem()` đọc dữ liệu.
- `AsyncStorage.removeItem()` xóa dữ liệu.

Nhờ đó, hồ sơ có thể được đọc lại khi người dùng mở ứng dụng sau khi đã lưu.

## 8. Luồng hoạt động của ứng dụng

Khi mở ứng dụng, chương trình kiểm tra dữ liệu hồ sơ đã lưu.

Nếu chưa có hồ sơ:

1. Hiển thị giao diện hồ sơ trống.
2. Người dùng chọn tạo hồ sơ.
3. Nhập thông tin và chọn ảnh đại diện.
4. Chương trình kiểm tra dữ liệu.
5. Nếu hợp lệ, dữ liệu được chuẩn hóa và lưu.
6. Hiển thị trang hồ sơ sinh viên.

Nếu đã có hồ sơ:

1. Hiển thị thông tin đã lưu.
2. Người dùng có thể chỉnh sửa hồ sơ.
3. Sau khi lưu thay đổi, giao diện được cập nhật.
4. Nếu chọn xóa, ứng dụng hiển thị hộp thoại xác nhận.
5. Sau khi xác nhận xóa, ứng dụng quay về trạng thái hồ sơ trống.

## 9. Kết quả thực hiện

Qua bài thực hành này, em đã xây dựng được ứng dụng quản lý hồ sơ sinh viên bằng React Native với giao diện theo ý tưởng Campus Passport.

Em hiểu rõ hơn cách chia giao diện thành các component, sử dụng useState để quản lý dữ liệu nhập và truyền dữ liệu giữa các thành phần.

Ngoài ra, em đã thực hành kiểm tra dữ liệu, chọn ảnh đại diện và lưu hồ sơ bằng AsyncStorage.

Việc tách riêng phần giao diện, kiểm tra dữ liệu và lưu trữ giúp code dễ theo dõi hơn khi cần chỉnh sửa hoặc bổ sung chức năng.