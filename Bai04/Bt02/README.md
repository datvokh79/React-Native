# BÀI 04 – BÀI TẬP 02: MY NOTEBOOK

## 1. Giới thiệu

**Tên bài nộp:** NotebookApp  
**Tên ứng dụng:** MARGIN – Your Personal Notebook  
**Nền tảng:** React Native  
**Môi trường phát triển:** Expo Snack  
**Expo SDK:** 50  
**Ngôn ngữ lập trình:** JavaScript  

MARGIN là ứng dụng sổ tay cá nhân được xây dựng nhằm hỗ trợ người dùng ghi chép, quản lý và lưu trữ những nội dung hằng ngày như công việc, học tập, ý tưởng và thông tin cá nhân.

Khi thực hiện bài tập, mình chọn thiết kế ứng dụng theo phong cách sổ tay kết hợp với bố cục tạp chí hiện đại. Giao diện sử dụng màu kem làm nền, màu nâu đỏ làm điểm nhấn và các thẻ nội dung được bo góc nhẹ. Mục đích là tạo cảm giác giống một cuốn sổ ghi chép cá nhân thay vì một ứng dụng quản lý dữ liệu thông thường.

Ứng dụng được chia thành nhiều component và màn hình riêng biệt. Phần xử lý dữ liệu được tách khỏi giao diện để code dễ theo dõi, chỉnh sửa và phát triển thêm.

## 2. Liên kết bài nộp

- **Ứng dụng Expo Snack:** [NotebookApp – MARGIN](https://snack.expo.dev/@tiendatkh79/notebookapp)
- **Mã nguồn GitHub:** [Bai04/Bt02](https://github.com/datvokh79/React-Native/tree/main/Bai04/Bt02)

## 3. Công nghệ và thư viện sử dụng

Dự án được xây dựng bằng React Native trên Expo Snack, sử dụng các thư viện sau:

| Công nghệ / thư viện | Phiên bản | Công dụng |
|---|---|---|
| Expo SDK | 50 | Môi trường chạy ứng dụng |
| React Native | Theo Expo SDK 50 | Xây dựng giao diện di động |
| JavaScript | ES6+ | Xử lý dữ liệu và chức năng |
| expo-file-system | ~16.0.9 | Lưu trữ và thao tác với tệp JSON |
| @expo/vector-icons | ^14.0.0 | Hiển thị biểu tượng |
| react-native-safe-area-context | 4.8.2 | Xử lý vùng an toàn trên điện thoại |

Các thư viện được khai báo trong Dependencies của Expo Snack:

```json
{
  "dependencies": {
    "expo-file-system": "~16.0.9",
    "@expo/vector-icons": "^14.0.0",
    "react-native-safe-area-context": "4.8.2"
  }
}
```

## 4. Các chức năng của ứng dụng

### 4.1. Quản lý ghi chú

Người dùng có thể thực hiện các thao tác:

- Thêm ghi chú mới.
- Xem nội dung chi tiết.
- Chỉnh sửa ghi chú đã tạo.
- Xóa ghi chú không còn cần thiết.
- Tìm kiếm theo tiêu đề hoặc nội dung.
- Lọc ghi chú theo danh mục.

Mỗi ghi chú được lưu dưới dạng một đối tượng gồm các trường:

| Tên trường | Kiểu dữ liệu | Nội dung |
|---|---|---|
| `id` | String | Mã riêng của ghi chú |
| `title` | String | Tiêu đề |
| `content` | String | Nội dung |
| `category` | String | Mã danh mục |
| `updatedAt` | String | Thời gian cập nhật |

Ví dụ một đối tượng ghi chú:

```javascript
{
  id: 'NOTE-001',
  title: 'Kế hoạch học tập',
  content: 'Hoàn thành bài tập React Native.',
  category: 'study',
  updatedAt: '2026-12-29T08:00:00.000Z'
}
```

### 4.2. Phân loại ghi chú

Ứng dụng có 5 danh mục để sắp xếp nội dung:

| Mã danh mục | Tên hiển thị |
|---|---|
| `work` | Công việc |
| `study` | Học tập |
| `idea` | Ý tưởng |
| `personal` | Cá nhân |
| `other` | Khác |

Mỗi danh mục có màu sắc và biểu tượng riêng. Người dùng có thể chọn danh mục khi tạo hoặc chỉnh sửa ghi chú.

### 4.3. Thống kê số lượng ghi chú

Khu vực thống kê hiển thị tổng số ghi chú và số lượng theo từng danh mục.

Khi chọn một thẻ thống kê, danh sách bên dưới sẽ được lọc theo danh mục tương ứng. Điều này giúp người dùng dễ theo dõi số lượng và tìm nội dung cần thiết.

### 4.4. Tìm kiếm ghi chú

Thanh tìm kiếm cho phép nhập từ khóa để tìm nội dung trong tiêu đề và phần ghi chú.

Ứng dụng sử dụng `filter()` kết hợp với `includes()` để kiểm tra nội dung có chứa từ khóa hay không. Từ khóa được chuyển về chữ thường trước khi so sánh để tìm kiếm thuận tiện hơn.

### 4.5. Sao lưu và khôi phục dữ liệu

Ứng dụng sử dụng `expo-file-system` để lưu dữ liệu dưới dạng JSON trong thư mục tài liệu của ứng dụng.

Hai tệp dữ liệu được sử dụng:

- `notes.json`: Tệp lưu danh sách ghi chú chính.
- `notes_backup.json`: Tệp lưu bản sao dữ liệu.

Các thao tác gồm:

- Sao lưu danh sách ghi chú hiện tại.
- Xóa toàn bộ dữ liệu chính.
- Khôi phục danh sách ghi chú từ bản sao lưu.
- Kiểm tra sự tồn tại của các tệp dữ liệu.

## 5. Cấu trúc thư mục dự án

Dự án được chia thành các thư mục và file như sau:

```text
NotebookApp/
│
├── App.js
│
├── components/
│   ├── DauTrang.js
│   ├── TheThongKe.js
│   ├── TheGhiChu.js
│   ├── DanhSachGhiChu.js
│   ├── ThanhTimKiem.js
│   └── ChonDanhMuc.js
│
├── screens/
│   ├── TrangChu.js
│   ├── TaoGhiChu.js
│   ├── ChiTietGhiChu.js
│   └── SaoLuuDuLieu.js
│
├── services/
│   └── luuTruGhiChu.js
│
├── hooks/
│   └── useGhiChu.js
│
├── utils/
│   ├── danhMuc.js
│   ├── dinhDangNgay.js
│   └── mauSac.js
│
├── assets/
├── images/
└── README.md
```

## 6. Giải thích các file và cách hoạt động

### 6.1. File `App.js`

Đây là file chính, chịu trách nhiệm kết nối các màn hình và điều khiển việc chuyển đổi giao diện.

Trong file này sử dụng `useState` để lưu màn hình hiện tại và ghi chú đang được chọn.

Các màn hình được kết nối:

- `TrangChu.js`: Màn hình chính.
- `TaoGhiChu.js`: Màn hình tạo và chỉnh sửa ghi chú.
- `ChiTietGhiChu.js`: Màn hình xem chi tiết.
- `SaoLuuDuLieu.js`: Màn hình sao lưu và khôi phục.

Hàm `renderManHinh()` kiểm tra giá trị màn hình hiện tại để hiển thị đúng nội dung.

Hàm `renderThanhDieuHuong()` tạo thanh điều hướng phía dưới màn hình, giúp chuyển giữa khu vực ghi chú và sao lưu.

Ngoài ra, ứng dụng sử dụng `SafeAreaProvider` và `SafeAreaView` từ `react-native-safe-area-context` để tránh tình trạng nội dung bị thanh trạng thái hoặc thanh điều hướng của điện thoại che khuất.

### 6.2. Thư mục `components`

Đây là nơi chứa những thành phần giao diện nhỏ, được tách riêng để dễ quản lý và sử dụng lại.

**`DauTrang.js`**

Hiển thị phần đầu trang của ứng dụng gồm tên MARGIN, dòng giới thiệu và nút mở khu vực sao lưu.

**`TheThongKe.js`**

Hiển thị các thẻ thống kê số lượng ghi chú. Mỗi thẻ tương ứng với một danh mục hoặc toàn bộ ghi chú. Khi nhấn vào thẻ, component gửi danh mục được chọn về màn hình cha.

**`TheGhiChu.js`**

Đảm nhiệm việc hiển thị từng ghi chú. Một thẻ gồm tên danh mục, tiêu đề, nội dung tóm tắt và ngày cập nhật. Ngoài ra còn có các nút chỉnh sửa và xóa.

**`DanhSachGhiChu.js`**

Sử dụng `FlatList` để hiển thị danh sách ghi chú. Mỗi phần tử được hiển thị thông qua component `TheGhiChu`.

Sử dụng FlatList giúp hiển thị danh sách dữ liệu thuận tiện hơn, đặc biệt khi số lượng ghi chú tăng lên.

**`ThanhTimKiem.js`**

Tạo ô nhập từ khóa tìm kiếm. Khi người dùng thay đổi nội dung, component gửi giá trị mới về màn hình cha thông qua props.

**`ChonDanhMuc.js`**

Hiển thị các lựa chọn danh mục theo chiều ngang bằng `ScrollView`. Khi người dùng chọn một danh mục, component thông báo lựa chọn mới để màn hình cha thực hiện lọc dữ liệu.

### 6.3. Thư mục `screens`

Đây là nơi chứa các màn hình chính của ứng dụng.

**`TrangChu.js`**

Màn hình tổng quan, kết hợp các component đầu trang, thống kê, tìm kiếm, chọn danh mục và danh sách ghi chú.

Trang chủ nhận dữ liệu và các hàm xử lý từ `App.js` thông qua `useGhiChu`.

**`TaoGhiChu.js`**

Dùng để tạo ghi chú mới hoặc chỉnh sửa ghi chú có sẵn.

Người dùng nhập tiêu đề, nội dung và chọn danh mục. Trước khi lưu, ứng dụng kiểm tra thông tin để tránh trường hợp bỏ trống các trường bắt buộc.

**`ChiTietGhiChu.js`**

Hiển thị đầy đủ nội dung của ghi chú được chọn, gồm tiêu đề, nội dung, danh mục và thời gian cập nhật.

Màn hình cung cấp các thao tác quay lại, chỉnh sửa và xóa ghi chú.

**`SaoLuuDuLieu.js`**

Màn hình quản lý dữ liệu. Người dùng có thể thực hiện sao lưu, khôi phục hoặc xóa toàn bộ danh sách ghi chú chính.

### 6.4. Thư mục `services`

**File `luuTruGhiChu.js`**

Đây là file phụ trách làm việc với dữ liệu được lưu trong thiết bị.

Dự án sử dụng:

```javascript
import * as FileSystem from 'expo-file-system';
```

Các hàm của `expo-file-system` được sử dụng trong dự án:

| Hàm | Chức năng |
|---|---|
| `getInfoAsync()` | Kiểm tra thông tin và sự tồn tại của tệp |
| `readAsStringAsync()` | Đọc nội dung tệp |
| `writeAsStringAsync()` | Ghi nội dung vào tệp |
| `deleteAsync()` | Xóa tệp dữ liệu |

Các hàm xử lý chính trong file:

| Hàm | Nhiệm vụ |
|---|---|
| `docDanhSachGhiChu()` | Đọc danh sách ghi chú |
| `luuDanhSachGhiChu()` | Lưu danh sách ghi chú |
| `saoLuuGhiChu()` | Tạo bản sao dữ liệu |
| `khoiPhucGhiChu()` | Khôi phục dữ liệu |
| `xoaDanhSachGhiChu()` | Xóa dữ liệu chính |
| `kiemTraTepDuLieu()` | Kiểm tra trạng thái các tệp |

Ngoài ra, file còn có những hàm hỗ trợ kiểm tra cấu trúc dữ liệu, đọc JSON và ghi JSON.

Việc tách riêng phần lưu trữ giúp các màn hình không cần trực tiếp thao tác với hệ thống tệp.

### 6.5. Thư mục `hooks`

**File `useGhiChu.js`**

Đây là custom hook dùng để quản lý trạng thái và các thao tác liên quan đến ghi chú.

Các React Hooks được sử dụng:

- `useState`: Quản lý danh sách ghi chú, từ khóa tìm kiếm, danh mục đang chọn và trạng thái xử lý.
- `useEffect`: Tự động tải dữ liệu khi ứng dụng khởi động.
- `useMemo`: Tính toán danh sách ghi chú sau khi tìm kiếm, lọc và thống kê.
- `useCallback`: Ghi nhớ các hàm xử lý như thêm, sửa, xóa và sao lưu.

Các chức năng xử lý dữ liệu được tập trung trong file này. Những màn hình chỉ cần gọi hàm tương ứng thay vì tự viết lại logic.

### 6.6. Thư mục `utils`

**`danhMuc.js`**

Chứa thông tin các danh mục ghi chú như mã danh mục, tên hiển thị, màu sắc, màu nền và biểu tượng.

**`dinhDangNgay.js`**

Chứa các hàm hỗ trợ xử lý thời gian như định dạng ngày, định dạng ngày giờ, lấy thời gian hiện tại và kiểm tra ngày hợp lệ.

**`mauSac.js`**

Quản lý màu sắc, kích thước chữ, khoảng cách và bo góc được sử dụng trong toàn bộ giao diện.

Việc tập trung những giá trị này giúp giao diện đồng bộ hơn và dễ thay đổi khi cần.

## 7. Một số đoạn code tiêu biểu

### 7.1. Khởi tạo trạng thái bằng useState

```javascript
const [danhSach, setDanhSach] = useState([]);
```

Đoạn code tạo một state để lưu danh sách ghi chú. Ban đầu danh sách là một mảng rỗng.

Khi dữ liệu được đọc từ tệp hoặc có thay đổi sau thao tác thêm, sửa, xóa, `setDanhSach()` sẽ cập nhật trạng thái để React hiển thị lại giao diện.

### 7.2. Hiển thị danh sách bằng FlatList

```jsx
<FlatList
  data={danhSach}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <TheGhiChu ghiChu={item} />
  )}
/>
```

Trong đó:

- `data`: Danh sách ghi chú cần hiển thị.
- `keyExtractor`: Lấy ID riêng của mỗi ghi chú.
- `renderItem`: Xác định component dùng để hiển thị từng ghi chú.

### 7.3. Tìm kiếm dữ liệu

```javascript
const ketQua = danhSach.filter((item) => {
  return (
    item.title.toLowerCase().includes(tuKhoa) ||
    item.content.toLowerCase().includes(tuKhoa)
  );
});
```

Đoạn code sử dụng `filter()` để lọc danh sách. `toLowerCase()` chuyển nội dung về chữ thường và `includes()` kiểm tra từ khóa có xuất hiện trong tiêu đề hoặc nội dung hay không.

### 7.4. Chuyển dữ liệu thành JSON

```javascript
const noiDung = JSON.stringify(duLieu, null, 2);
```

`JSON.stringify()` chuyển dữ liệu JavaScript thành chuỗi JSON để có thể ghi vào tệp.

Khi đọc dữ liệu, ứng dụng sử dụng `JSON.parse()` để chuyển chuỗi JSON trở lại thành mảng hoặc đối tượng JavaScript.

### 7.5. Đọc dữ liệu từ tệp

```javascript
const noiDung = await FileSystem.readAsStringAsync(
  duongDan,
  {
    encoding: FileSystem.EncodingType.UTF8,
  }
);

const duLieu = JSON.parse(noiDung);
```

Ứng dụng đọc nội dung của tệp bằng `readAsStringAsync()`, sau đó phân tích dữ liệu JSON để lấy danh sách ghi chú.

### 7.6. Lưu dữ liệu vào tệp

```javascript
await FileSystem.writeAsStringAsync(
  duongDan,
  JSON.stringify(duLieu, null, 2),
  {
    encoding: FileSystem.EncodingType.UTF8,
  }
);
```

Đoạn code chuyển dữ liệu thành JSON rồi ghi vào tệp bằng `writeAsStringAsync()`.

## 8. Hình ảnh giao diện ứng dụng

Các hình ảnh dưới đây ghi lại giao diện thực tế của ứng dụng sau khi hoàn thiện trên Expo Snack.

### 8.1. Màn hình trang chủ

**Hình 1 – Giao diện chính của MARGIN**

![Trang chủ MARGIN](images/trang-chu.png)

Trang chủ hiển thị tên ứng dụng, các thẻ thống kê, thanh tìm kiếm, bộ lọc danh mục và danh sách ghi chú.

### 8.2. Khu vực thống kê và danh mục

**Hình 2 – Thống kê số lượng ghi chú**

![Thống kê danh mục](images/thong-ke-danh-muc.png)

Các thẻ thống kê giúp theo dõi số lượng ghi chú của từng danh mục. Khi chọn một danh mục, danh sách sẽ thay đổi theo lựa chọn.

### 8.3. Danh sách ghi chú

**Hình 3 – Các thẻ ghi chú**

![Danh sách ghi chú](images/danh-sach-ghi-chu.png)

Mỗi ghi chú được trình bày trong một thẻ riêng, hiển thị danh mục, tiêu đề, nội dung tóm tắt và thời gian cập nhật.

### 8.4. Màn hình tạo ghi chú

**Hình 4 – Tạo và chỉnh sửa ghi chú**

![Tạo ghi chú](images/tao-ghi-chu.png)

Màn hình cho phép nhập tiêu đề, nội dung và chọn danh mục. Người dùng có thể lưu ghi chú mới hoặc cập nhật ghi chú đã có.

### 8.5. Màn hình chi tiết

**Hình 5 – Xem nội dung ghi chú**

![Chi tiết ghi chú](images/chi-tiet-ghi-chu.png)

Hiển thị đầy đủ nội dung của ghi chú đang chọn, kèm theo các thao tác chỉnh sửa và xóa.

### 8.6. Màn hình sao lưu dữ liệu

**Hình 6 – Sao lưu và khôi phục**

![Sao lưu dữ liệu](images/sao-luu-du-lieu.png)

Màn hình cung cấp các thao tác sao lưu, khôi phục và xóa dữ liệu chính.

### 8.7. Giao diện sau khi điều chỉnh Safe Area

**Hình 7 – Điều chỉnh vùng an toàn trên điện thoại**

![Safe Area](images/safe-area.png)

Trong quá trình chạy thử, một số nội dung bị thanh trạng thái phía trên và thanh điều hướng phía dưới che khuất.

Mình đã bổ sung `SafeAreaProvider` và `SafeAreaView` từ `react-native-safe-area-context` để xử lý vùng an toàn, giúp nội dung hiển thị đúng vị trí hơn trên điện thoại.

## 9. Kiểm tra ứng dụng

Các nội dung cần kiểm tra sau khi hoàn thiện:

| STT | Nội dung kiểm tra | Kết quả |
|---|---|---|
| 1 | Mở ứng dụng và tải dữ liệu | Chưa cập nhật |
| 2 | Tạo ghi chú mới | Chưa cập nhật |
| 3 | Xem chi tiết ghi chú | Chưa cập nhật |
| 4 | Chỉnh sửa ghi chú | Chưa cập nhật |
| 5 | Xóa một ghi chú | Chưa cập nhật |
| 6 | Tìm kiếm ghi chú | Chưa cập nhật |
| 7 | Lọc theo danh mục | Chưa cập nhật |
| 8 | Thống kê số lượng ghi chú | Chưa cập nhật |
| 9 | Sao lưu dữ liệu | Chưa cập nhật |
| 10 | Xóa dữ liệu chính | Chưa cập nhật |
| 11 | Khôi phục dữ liệu từ bản sao lưu | Chưa cập nhật |
| 12 | Kiểm tra hiển thị trên điện thoại | Đã điều chỉnh Safe Area |

Sau khi kiểm tra trực tiếp, kết quả sẽ được cập nhật tương ứng trong bảng.

## 10. Tổng kết

Qua bài tập My Notebook, mình đã thực hành xây dựng một ứng dụng ghi chú bằng React Native và Expo Snack.

Trong quá trình thực hiện, mình đã sử dụng component, props, state, React Hooks, FlatList, xử lý sự kiện và lưu trữ dữ liệu JSON bằng Expo FileSystem.

Điểm mình chú trọng là chia ứng dụng thành nhiều phần riêng biệt thay vì viết toàn bộ code trong một file. Các component phụ trách giao diện, screens phụ trách từng màn hình, hooks quản lý trạng thái và services xử lý lưu trữ dữ liệu.
