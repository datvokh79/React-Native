# ProfileApp - Campus Passport

**Bài thực hành:** Bt04  
**Sinh viên:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Mã sinh viên:** CDCNTT18B09  

## 1. Link ứng dụng

- Tên bài nộp: ProfileApp
- Tên giao diện: Campus Passport
- Nền tảng: React Native và Expo Snack
- [Mở ứng dụng ProfileApp trên Expo](https://snack.expo.dev/@tiendatkh79/profileapp)
- [Xem mã nguồn Bt04 trên GitHub](https://github.com/datvokh79/React-Native/tree/main/Bai03/Bt04)

## 2. Giới thiệu ứng dụng

Trong bài thực hành Bt04, em xây dựng ứng dụng quản lý hồ sơ sinh viên bằng React Native và chạy thử trên Expo Snack.

Thay vì thiết kế hồ sơ theo dạng thẻ thông tin thông thường, em lựa chọn ý tưởng Campus Passport, lấy cảm hứng từ hình thức của một cuốn hộ chiếu.

Giao diện sử dụng tông màu xanh navy, vàng và kem. Các đường hoa văn hình học được sử dụng làm chi tiết trang trí nhằm tạo điểm nhận diện riêng cho ứng dụng.

Phần bìa được thiết kế giống bìa hộ chiếu, còn phần thông tin sinh viên được trình bày trên nền giấy sáng màu, kết hợp ảnh đại diện và các thông tin cá nhân.

Ứng dụng cho phép người dùng tạo hồ sơ, chọn ảnh đại diện, xem thông tin, chỉnh sửa và xóa hồ sơ. Dữ liệu được lưu bằng AsyncStorage để có thể đọc lại khi mở ứng dụng.

## 3. Các chức năng đã thực hiện

- Hiển thị bìa hộ chiếu Campus Passport.
- Hiển thị trạng thái khi chưa có hồ sơ.
- Tạo hồ sơ sinh viên.
- Chọn ảnh đại diện từ thư viện ảnh.
- Xem ảnh đại diện trước khi lưu.
- Hiển thị thông tin hồ sơ sau khi lưu.
- Chỉnh sửa thông tin và ảnh đại diện.
- Xóa hồ sơ với hộp thoại xác nhận.
- Kiểm tra các trường nhập liệu.
- Chuẩn hóa dữ liệu trước khi lưu.
- Lưu và đọc lại hồ sơ bằng AsyncStorage.

## 4. Công nghệ sử dụng

| Công nghệ | Mục đích sử dụng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| JavaScript | Xử lý dữ liệu và chức năng |
| Expo Snack | Viết code và chạy thử ứng dụng |
| React Hooks | Quản lý trạng thái dữ liệu |
| AsyncStorage | Lưu trữ hồ sơ trên thiết bị |
| Expo Image Picker | Chọn ảnh đại diện |
| React Native SVG | Tạo hoa văn trang trí |
| Ionicons | Hiển thị biểu tượng trên giao diện |
| StyleSheet | Quản lý và định dạng giao diện |

## 5. Hình ảnh giao diện ứng dụng

### 5.1. Giao diện hồ sơ sinh viên

![Giao diện hồ sơ](./HinhAnh/01_trang_ho_so.png)

Đây là giao diện hiển thị sau khi người dùng đã tạo và lưu hồ sơ.

Phần trên có tiêu đề Campus Passport và các nút thao tác. Phần nội dung được trình bày theo phong cách trang thông tin của hộ chiếu.

Thông tin hiển thị gồm:

- Ảnh đại diện.
- Mã sinh viên.
- Họ và tên.
- Lớp.
- Email.
- Sở thích.

Phía dưới có hai nút chỉnh sửa và xóa hồ sơ để người dùng thực hiện các thao tác khi cần thiết.

### 5.2. Giao diện thêm hồ sơ

![Giao diện thêm hồ sơ](./HinhAnh/02_them_ho_so.png)

Khi người dùng chọn tạo hồ sơ, ứng dụng chuyển sang biểu mẫu nhập thông tin.

Các trường nhập liệu được bố trí theo chiều dọc để người dùng dễ thao tác trên điện thoại.

Người dùng cần nhập thông tin sinh viên và có thể chọn thêm ảnh đại diện trước khi lưu.

Nếu dữ liệu chưa hợp lệ, ứng dụng hiển thị thông báo tương ứng để người dùng kiểm tra lại.

### 5.3. Chọn ảnh đại diện

![Chọn ảnh đại diện](./HinhAnh/03_chon_anh.png)

Người dùng có thể chọn ảnh đại diện từ thư viện ảnh của thiết bị.

Sau khi chọn, ảnh được hiển thị trong biểu mẫu để người dùng kiểm tra trước khi lưu hồ sơ.

Ảnh đại diện là thông tin tùy chọn. Nếu chưa chọn ảnh, ứng dụng sử dụng biểu tượng và chữ cái đầu của tên để thay thế.

### 5.4. Chỉnh sửa hồ sơ

![Chỉnh sửa hồ sơ](./HinhAnh/04_sua_ho_so.png)

Khi nhấn nút chỉnh sửa, ứng dụng hiển thị lại biểu mẫu với dữ liệu đã lưu trước đó.

Người dùng có thể thay đổi họ tên, mã sinh viên, lớp, email, sở thích hoặc ảnh đại diện.

Sau khi lưu, trang hồ sơ hiển thị dữ liệu mới mà không cần tạo lại toàn bộ hồ sơ.

### 5.5. Xóa hồ sơ

![Xóa hồ sơ](./HinhAnh/05_xoa_ho_so.png)

Khi người dùng nhấn nút xóa, ứng dụng hiển thị hộp thoại xác nhận.

Việc xác nhận giúp hạn chế trường hợp người dùng vô tình xóa dữ liệu.

Sau khi xác nhận, hồ sơ được xóa khỏi bộ nhớ và ứng dụng chuyển về trạng thái chưa có hồ sơ.

## 6. Các component trong ứng dụng

Em chia giao diện thành các component riêng để dễ quản lý, chỉnh sửa và tái sử dụng.

Mỗi component đảm nhiệm một phần công việc, từ hiển thị hoa văn, bìa hộ chiếu đến nhập và hiển thị thông tin sinh viên.

### 6.1. Component HoaVan.js

Component này phụ trách tạo các chi tiết hoa văn trang trí cho giao diện.

Em sử dụng React Native SVG để xây dựng các đường nét hình học, lấy cảm hứng từ hoa văn trên hộ chiếu.

Hoa văn có thể được sử dụng ở nhiều vị trí như bìa hộ chiếu, nền giao diện hồ sơ trống và trang thông tin sinh viên.

**Đoạn code sử dụng component hoa văn trong TrangHoSo.js:**

```jsx
<View style={styles.trangGiay}>
  <NenHoaVan />

  <View style={styles.noiDungGiay}>
    {/* Nội dung hồ sơ sinh viên */}
  </View>
</View>
```

Trong đó:

- `trangGiay` là khung chứa nội dung trang hồ sơ.
- `NenHoaVan` là component hiển thị hoa văn trang trí.
- `noiDungGiay` chứa các thông tin được trình bày trên trang hồ sơ.

Việc tách hoa văn thành component riêng giúp em có thể sử dụng lại mà không cần viết lại toàn bộ phần trang trí ở mỗi màn hình.

**Hình ảnh kết quả hoa văn:**

![Hoa văn](./HinhAnh/06_hoa_van.webp)

Hình ảnh trên thể hiện các đường nét hình học được bố trí theo dạng vòng tròn trên nền xanh navy.

Khi sử dụng trong giao diện, hoa văn tạo thêm chi tiết trang trí và giúp ứng dụng có phong cách gần với một cuốn hộ chiếu hơn.

### 6.2. Component BiaHoChieu.js

Component này xây dựng màn hình bìa hộ chiếu Campus Passport.

Bìa sử dụng nền xanh navy, viền vàng và biểu tượng mũ tốt nghiệp để thể hiện chủ đề sinh viên.

Các thành phần chính gồm:

- Khung bìa hộ chiếu.
- Hoa văn trang trí.
- Biểu tượng mũ tốt nghiệp.
- Tiêu đề Campus Passport.
- Dòng chữ Hộ chiếu sinh viên.
- Thông tin trường và địa điểm.

**Hình ảnh giao diện bìa:**

![Bìa hộ chiếu](./HinhAnh/07_bia_ho_chieu.webp)

Phần tiêu đề được đặt ở vị trí trung tâm để tạo điểm nhấn. Các chi tiết hoa văn được bố trí ở góc nhằm giữ cho nội dung chính dễ đọc.

Việc tách bìa thành component riêng giúp em có thể thay đổi màu sắc, biểu tượng và bố cục mà không ảnh hưởng đến phần xử lý dữ liệu hồ sơ.

### 6.3. Component HoSoTrong.js

Component này hiển thị khi ứng dụng chưa có dữ liệu hồ sơ.

Thay vì để màn hình trống, ứng dụng hiển thị biểu tượng, thông báo và nút tạo hồ sơ để hướng dẫn người dùng thực hiện thao tác tiếp theo.

**Hình ảnh giao diện khi chưa có hồ sơ:**

![Hồ sơ trống](./HinhAnh/08_ho_so_trong.webp)

Giao diện gồm:

- Biểu tượng minh họa hồ sơ.
- Thông báo Chưa có hồ sơ.
- Nội dung hướng dẫn tạo hồ sơ sinh viên.
- Nút Tạo hồ sơ.
- Chức năng quay về bìa.

Khi người dùng chọn tạo hồ sơ, ứng dụng chuyển sang biểu mẫu nhập thông tin.

Component này cũng được hiển thị sau khi người dùng xác nhận xóa hồ sơ đã lưu.

### 6.4. Component BieuMauHoSo.js

Đây là component phụ trách biểu mẫu nhập thông tin sinh viên.

Biểu mẫu được sử dụng cho cả hai trường hợp thêm mới và chỉnh sửa hồ sơ.

Các trường dữ liệu gồm:

- Mã sinh viên.
- Họ và tên.
- Lớp.
- Email.
- Sở thích.
- Ảnh đại diện.

**Đoạn code quản lý trạng thái biểu mẫu:**

```javascript
const [duLieu, setDuLieu] = useState(hoSoBanDau);
```

Trong đó:

- `useState` dùng để quản lý trạng thái của biểu mẫu.
- `duLieu` chứa thông tin người dùng đang nhập.
- `setDuLieu` cập nhật dữ liệu khi người dùng thay đổi thông tin.
- `hoSoBanDau` là dữ liệu ban đầu được truyền vào biểu mẫu.

Khi tạo hồ sơ mới, dữ liệu ban đầu là các trường rỗng. Khi chỉnh sửa, biểu mẫu sử dụng thông tin đã lưu để người dùng không phải nhập lại từ đầu.

Khi trạng thái dữ liệu thay đổi, React Native sẽ cập nhật giao diện tương ứng.

**Hình ảnh biểu mẫu nhập thông tin:**

![Biểu mẫu hồ sơ](./HinhAnh/02_them_ho_so.png)

**Hình ảnh sau khi chọn ảnh đại diện:**

![Chọn ảnh đại diện](./HinhAnh/03_chon_anh.png)

Sau khi bổ sung chức năng chọn ảnh, biểu mẫu không chỉ nhập thông tin văn bản mà còn cho phép người dùng xem trước ảnh đại diện.

Ảnh được đưa vào dữ liệu biểu mẫu và lưu cùng hồ sơ khi người dùng nhấn lưu.

**Hình ảnh khi chỉnh sửa hồ sơ:**

![Biểu mẫu chỉnh sửa](./HinhAnh/04_sua_ho_so.png)

Ở chế độ chỉnh sửa, các trường nhập được điền bằng dữ liệu đã lưu trước đó.

Người dùng có thể thay đổi một hoặc nhiều trường rồi lưu lại hồ sơ.

### 6.5. Component TrangHoSo.js

Component này hiển thị thông tin hồ sơ sau khi dữ liệu đã được lưu.

Giao diện được trình bày theo phong cách trang thông tin của hộ chiếu, gồm ảnh đại diện, thông tin sinh viên, sở thích và các nút thao tác.

**Đoạn code hiển thị ảnh đại diện:**

```jsx
<View style={styles.chanDung}>
  {hoSo.anhDaiDien ? (
    <Image
      source={{ uri: hoSo.anhDaiDien }}
      style={styles.anhDaiDien}
      resizeMode="cover"
    />
  ) : (
    <>
      <Ionicons
        name="person"
        size={54}
        color={mau.navySang}
      />

      <Text style={styles.chuCai}>
        {chuCai}
      </Text>
    </>
  )}
</View>
```

Đoạn code sử dụng điều kiện để kiểm tra hồ sơ có ảnh đại diện hay không.

Nếu `hoSo.anhDaiDien` có dữ liệu, component sử dụng `Image` để hiển thị ảnh đã chọn.

Nếu chưa có ảnh, ứng dụng hiển thị biểu tượng người dùng và chữ cái đầu của tên.

Thuộc tính `resizeMode="cover"` giúp ảnh lấp đầy khung chân dung mà không bị kéo méo theo kích thước khung.

**Đoạn code định dạng khung ảnh:**

```javascript
chanDung: {
  width: 100,
  height: 135,
  borderWidth: 2,
  borderColor: mau.navySang,
  backgroundColor: '#C9D4DA',
  borderRadius: 8,
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
},

anhDaiDien: {
  width: '100%',
  height: '100%',
},
```

Trong đó:

- `width` và `height` xác định kích thước khung chân dung.
- `borderWidth` và `borderColor` tạo đường viền.
- `borderRadius` bo góc khung ảnh.
- `overflow: 'hidden'` giúp phần ảnh không tràn ra ngoài khung.
- `width: '100%'` và `height: '100%'` giúp ảnh lấp đầy khung chứa.

**Đoạn code hiển thị từng trường thông tin:**

```jsx
function TruongThongTin({ nhan, giaTri }) {
  return (
    <View style={styles.truong}>
      <Text style={styles.nhan}>{nhan}</Text>
      <Text style={styles.giaTri}>
        {giaTri}
      </Text>
    </View>
  );
}
```

Ví dụ khi hiển thị mã sinh viên:

```jsx
<TruongThongTin
  nhan="Mã sinh viên / ID"
  giaTri={hoSo.maSinhVien}
/>
```

Hàm `TruongThongTin` giúp em tái sử dụng cùng một cách trình bày cho mã sinh viên, họ tên, lớp và email.

Nhờ đó, các trường thông tin có bố cục thống nhất và dễ chỉnh sửa khi cần thay đổi giao diện.

**Hình ảnh kết quả sau khi lưu hồ sơ:**

![Trang hồ sơ sinh viên](./HinhAnh/01_trang_ho_so.png)

### 6.6. Component HopThoai.js

Component này phụ trách hiển thị hộp thoại trong quá trình thao tác với hồ sơ.

Khi người dùng chọn xóa, ứng dụng yêu cầu xác nhận trước khi thực hiện.

Hộp thoại giúp người dùng có thể kiểm tra lại thao tác và tránh xóa nhầm dữ liệu.

**Hình ảnh hộp thoại xác nhận:**

![Hộp thoại xác nhận xóa](./HinhAnh/05_xoa_ho_so.png)

Nếu người dùng hủy, hồ sơ được giữ nguyên.

Nếu người dùng xác nhận, ứng dụng thực hiện xóa dữ liệu và chuyển về giao diện hồ sơ trống.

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

Khi tạo hồ sơ mới, các trường được khởi tạo bằng chuỗi rỗng.

Cách làm này giúp biểu mẫu có cấu trúc dữ liệu thống nhất và hạn chế lỗi khi xử lý các trường chưa có giá trị.

Trường `anhDaiDien` được bổ sung để lưu dữ liệu ảnh đại diện.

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

Đây là một phần của hàm kiểm tra dữ liệu hồ sơ.

Hàm nhận đối tượng `hoSo` và tạo đối tượng `loi` để lưu thông báo lỗi tương ứng với từng trường.

Phương thức `trim()` giúp loại bỏ khoảng trắng ở đầu và cuối chuỗi.

Nhờ đó, trường hợp người dùng chỉ nhập dấu cách vẫn được xem là chưa nhập thông tin.

Nếu dữ liệu chưa hợp lệ, hàm trả về các thông báo lỗi để biểu mẫu hiển thị cho người dùng.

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

Biểu thức chính quy được sử dụng để kiểm tra email có phần tên, ký tự `@` và phần tên miền.

Phương thức `test()` trả về giá trị đúng hoặc sai dựa trên kết quả kiểm tra chuỗi.

Ví dụ:

| Dữ liệu nhập | Kết quả |
|---|---|
| Để trống | Yêu cầu nhập email |
| sinhvien | Sai định dạng |
| sinhvien@gmail.com | Hợp lệ |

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
- Sở thích được tách thành mảng và xử lý từng phần tử.
- `filter(Boolean)` loại bỏ các phần tử rỗng.
- `join(', ')` ghép các sở thích thành chuỗi, phân cách bằng dấu phẩy.
- `anhDaiDien` giữ lại dữ liệu ảnh đã chọn. Nếu chưa có ảnh thì sử dụng chuỗi rỗng.

Ví dụ:

| Trước khi chuẩn hóa | Sau khi chuẩn hóa |
|---|---|
| cdcntt18b09 | CDCNTT18B09 |
| cd-cntt18b | CD-CNTT18B |
| Du lịch , Nhiếp ảnh , | Du lịch, Nhiếp ảnh |

Việc giữ trường `anhDaiDien` trong hàm chuẩn hóa rất quan trọng vì nếu bỏ qua trường này, ảnh có thể không được lưu cùng hồ sơ.

### 7.6. Chọn ảnh đại diện

Ứng dụng sử dụng thư viện `expo-image-picker` để mở thư viện ảnh trên thiết bị.

Sau khi người dùng chọn ảnh, dữ liệu ảnh được đưa vào trạng thái của biểu mẫu.

Trong phiên bản này, ảnh đại diện được lưu dưới dạng Base64 để có thể lưu cùng dữ liệu hồ sơ bằng AsyncStorage.

Khi hiển thị trang hồ sơ, ứng dụng đọc trường `anhDaiDien` và sử dụng làm nguồn ảnh cho component `Image`.

**Sự thay đổi giao diện khi chọn ảnh:**

| Trước khi chọn ảnh | Sau khi chọn ảnh |
|---|---|
| Hiển thị phần chọn ảnh | Hiển thị ảnh đại diện đã chọn |
| Chưa có dữ liệu ảnh | Có dữ liệu ảnh trong biểu mẫu |

**Ảnh minh họa sau khi chọn ảnh:**

![Ảnh đại diện trong biểu mẫu](./HinhAnh/03_chon_anh.png)

### 7.7. Lưu trữ hồ sơ

File: `services/LuuHoSo.js`

Ứng dụng sử dụng AsyncStorage để lưu dữ liệu hồ sơ trên thiết bị.

Dữ liệu hồ sơ là một đối tượng JavaScript nên cần chuyển thành chuỗi JSON trước khi lưu.

Các phương thức được sử dụng gồm:

- `JSON.stringify()` chuyển đối tượng thành chuỗi JSON.
- `JSON.parse()` chuyển chuỗi JSON trở lại đối tượng.
- `AsyncStorage.setItem()` lưu dữ liệu.
- `AsyncStorage.getItem()` đọc dữ liệu.
- `AsyncStorage.removeItem()` xóa dữ liệu.

Nhờ đó, hồ sơ có thể được đọc lại khi người dùng mở ứng dụng sau khi đã lưu.

### 7.8. Quản lý màu sắc giao diện

File: `styles/BangMau.js`

Ứng dụng sử dụng bảng màu chung để quản lý các màu sắc trong giao diện.

Ví dụ khi sử dụng màu nền và màu biểu tượng:

```javascript
manHinh: {
  flex: 1,
  backgroundColor: mau.navy,
},
```

```jsx
<Ionicons
  name="book-outline"
  size={25}
  color={mau.vangSang}
/>
```

Việc sử dụng bảng màu chung giúp các component có màu sắc thống nhất.

Khi cần thay đổi tông màu của ứng dụng, em có thể điều chỉnh trong bảng màu thay vì sửa từng vị trí riêng lẻ.

## 8. Sự thay đổi giao diện khi thao tác

### 8.1. Từ hồ sơ trống sang biểu mẫu

Khi chưa có dữ liệu, ứng dụng hiển thị thông báo chưa có hồ sơ.

Sau khi người dùng nhấn Tạo hồ sơ, giao diện chuyển sang biểu mẫu nhập thông tin.

| Chưa có hồ sơ | Tạo hồ sơ |
|---|---|
| ![Hồ sơ trống](./HinhAnh/08_ho_so_trong.webp) | ![Biểu mẫu](./HinhAnh/02_them_ho_so.png) |

### 8.2. Từ biểu mẫu sang trang hồ sơ

Sau khi người dùng nhập thông tin hợp lệ và lưu, ứng dụng hiển thị trang hồ sơ sinh viên.

Thông tin văn bản và ảnh đại diện được trình bày theo bố cục hộ chiếu.

| Nhập thông tin | Hiển thị hồ sơ |
|---|---|
| ![Nhập hồ sơ](./HinhAnh/03_chon_anh.png) | ![Hồ sơ đã lưu](./HinhAnh/01_trang_ho_so.png) |

### 8.3. Từ trang hồ sơ sang chỉnh sửa

Khi nhấn nút chỉnh sửa, ứng dụng chuyển sang biểu mẫu có sẵn dữ liệu.

Người dùng có thể thay đổi thông tin hoặc ảnh đại diện và lưu lại.

| Hồ sơ hiện tại | Chỉnh sửa hồ sơ |
|---|---|
| ![Hồ sơ](./HinhAnh/01_trang_ho_so.png) | ![Chỉnh sửa](./HinhAnh/04_sua_ho_so.png) |

### 8.4. Từ trang hồ sơ sang xác nhận xóa

Khi nhấn nút xóa, ứng dụng hiển thị hộp thoại xác nhận.

Sau khi xác nhận, hồ sơ được xóa và ứng dụng quay về trạng thái chưa có hồ sơ.

| Trang hồ sơ | Xác nhận xóa | Sau khi xóa |
|---|---|---|
| ![Hồ sơ](./HinhAnh/01_trang_ho_so.png) | ![Xác nhận](./HinhAnh/05_xoa_ho_so.png) | ![Hồ sơ trống](./HinhAnh/08_ho_so_trong.webp) |

## 9. Luồng hoạt động của ứng dụng

Khi mở ứng dụng, người dùng có thể xem bìa Campus Passport và truy cập phần hồ sơ.

Chương trình kiểm tra dữ liệu hồ sơ đã lưu trong bộ nhớ.

**Trường hợp chưa có hồ sơ:**

1. Hiển thị giao diện hồ sơ trống.
2. Người dùng chọn tạo hồ sơ.
3. Nhập thông tin và chọn ảnh đại diện nếu cần.
4. Chương trình kiểm tra dữ liệu.
5. Nếu hợp lệ, dữ liệu được chuẩn hóa và lưu.
6. Hiển thị trang hồ sơ sinh viên.

**Trường hợp đã có hồ sơ:**

1. Hiển thị thông tin đã lưu.
2. Người dùng có thể chỉnh sửa hồ sơ.
3. Sau khi lưu thay đổi, giao diện được cập nhật.
4. Nếu chọn xóa, ứng dụng hiển thị hộp thoại xác nhận.
5. Sau khi xác nhận xóa, ứng dụng quay về trạng thái hồ sơ trống.

## 10. Kết quả thực hiện

Qua bài thực hành này, em đã xây dựng được ứng dụng quản lý hồ sơ sinh viên bằng React Native với giao diện theo ý tưởng Campus Passport.

Em đã thực hành chia giao diện thành các component riêng, sử dụng `useState` để quản lý dữ liệu nhập và truyền dữ liệu giữa các thành phần.

Ngoài ra, em đã thực hiện chức năng chọn ảnh đại diện, kiểm tra dữ liệu, chỉnh sửa, xóa và lưu hồ sơ bằng AsyncStorage.

Phần giao diện được thiết kế với màu sắc và hoa văn thống nhất để tạo điểm nhận diện riêng cho ứng dụng.

Việc tách phần giao diện, kiểm tra dữ liệu và lưu trữ thành các file riêng giúp em dễ theo dõi và chỉnh sửa code hơn khi bổ sung chức năng.
