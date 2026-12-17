# BÀI TẬP 03 – PRODUCT APP

## 1. Thông tin bài tập

- **Họ và tên:** Võ Tiến Đạt
- **Lớp:** CĐ-CNTT18B
- **Mã sinh viên:** CDCNTT18B09
- **Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang
- **Tên ứng dụng:** ProductApp
- **Ý tưởng thiết kế:** FRAME GEAR – Cửa hàng thiết bị nhiếp ảnh.

### Giới thiệu

Trong bài tập này, em xây dựng một ứng dụng React Native có chức năng hiển thị danh sách sản phẩm. Thay vì sử dụng giao diện cửa hàng thông thường, em chọn ý tưởng FRAME GEAR, một cửa hàng chuyên về thiết bị nhiếp ảnh như máy ảnh, ống kính, đèn flash và phụ kiện.

Giao diện được thiết kế theo phong cách tối giản, sử dụng nền tối kết hợp với màu vàng đồng để tạo cảm giác cao cấp và phù hợp với chủ đề nhiếp ảnh.

Ứng dụng tập trung vào việc thực hành cách chia giao diện thành các component, truyền dữ liệu bằng Props, quản lý trạng thái bằng useState và hiển thị danh sách sản phẩm bằng FlatList.

## 2. Link ứng dụng và mã nguồn

- **Ứng dụng Expo:** [ProductApp – https://snack.expo.dev/@tiendatkh79/productapp]
- **Mã nguồn GitHub:** https://github.com/datvokh79/React-Native

## 3. Công nghệ sử dụng

Trong quá trình thực hiện bài tập, em sử dụng:

- React Native: Xây dựng giao diện ứng dụng di động.
- JavaScript: Xử lý dữ liệu và chức năng.
- Expo Snack: Viết code, chạy thử và kiểm tra ứng dụng.
- StyleSheet: Thiết kế và định dạng giao diện.
- FlatList: Hiển thị danh sách sản phẩm.
- useState: Quản lý trạng thái danh mục và giỏ hàng.
- Props: Truyền dữ liệu từ component cha xuống component con.

## 4. Cấu trúc thư mục

```text
ProductApp/
│
├── App.js
│
├── assets/
│   ├── canon-eos-r50.webp
│   ├── canon-rf-50mm-f18.webp
│   ├── canon-ef-85mm-f18.webp
│   ├── godox-flash-reference.webp
│   ├── sandisk-extreme-pro-128gb.webp
│   └── benro-t600.webp
│
├── components/
│   ├── ProductCard.js
│   └── DanhMuc.js
│
├── data/
│   └── sanPham.js
│
└── styles/
    └── mauSac.js
```

**Giải thích các thư mục và tập tin:**

- `App.js`: Tập tin chính, chịu trách nhiệm kết hợp các component và điều khiển hoạt động của ứng dụng.
- `assets/`: Lưu trữ hình ảnh sản phẩm được sử dụng trong ứng dụng.
- `components/ProductCard.js`: Component hiển thị thông tin của một sản phẩm.
- `components/DanhMuc.js`: Component hiển thị danh mục và xử lý lựa chọn danh mục.
- `data/sanPham.js`: Chứa dữ liệu mẫu của các sản phẩm.
- `styles/mauSac.js`: Quản lý màu sắc và các thông số thiết kế dùng chung.

## 5. Quá trình xây dựng và giải thích code

### 5.1. Xây dựng dữ liệu sản phẩm – sanPham.js

Đầu tiên, em tạo tập tin `sanPham.js` trong thư mục `data` để lưu thông tin các sản phẩm.

Mỗi sản phẩm được biểu diễn bằng một đối tượng gồm các thuộc tính:

```javascript
{
  id: 'SP01',
  ten: 'Canon EOS R50',
  moTa: 'Máy ảnh mirrorless nhỏ gọn.',
  gia: 16500000,
  hinhAnh: require('../assets/canon-eos-r50.webp'),
  danhMuc: 'Máy ảnh',
  noiBat: true,
}
```

Ý nghĩa các thuộc tính:

| Thuộc tính | Chức năng |
|---|---|
| `id` | Mã định danh sản phẩm |
| `ten` | Tên sản phẩm |
| `moTa` | Mô tả sản phẩm |
| `gia` | Giá bán |
| `hinhAnh` | Hình ảnh sản phẩm |
| `danhMuc` | Danh mục sản phẩm |
| `noiBat` | Xác định sản phẩm có nổi bật hay không |

Dữ liệu được lưu dưới dạng mảng `sanPham`, sau đó xuất ra bằng:

```javascript
export default sanPham;
```

Trong `App.js`, em sử dụng lệnh import để lấy dữ liệu:

```javascript
import sanPham from './data/sanPham';
```

Cách tổ chức này giúp phần dữ liệu tách biệt với giao diện, thuận tiện khi cần thêm, sửa hoặc xóa sản phẩm.

**Hình ảnh minh họa:**

![Dữ liệu sản phẩm](images/du-lieu-san-pham.png)

### 5.2. Xây dựng component ProductCard.js

`ProductCard.js` được tạo để hiển thị thông tin của từng sản phẩm.

Thay vì viết giao diện sản phẩm nhiều lần trong `App.js`, em tách thành một component riêng để có thể tái sử dụng.

Component nhận hai Props:

```javascript
export default function ProductCard({
  sanPham,
  onThemVaoGio
}) {
```

Trong đó:

- `sanPham`: Nhận dữ liệu của sản phẩm cần hiển thị.
- `onThemVaoGio`: Nhận hàm xử lý khi người dùng nhấn nút thêm vào giỏ hàng.

Hình ảnh được hiển thị thông qua component `Image`:

```jsx
<Image
  source={sanPham.hinhAnh}
  style={styles.hinhAnh}
  resizeMode="cover"
/>
```

Tên và mô tả sản phẩm được lấy trực tiếp từ dữ liệu:

```jsx
<Text style={styles.tenSanPham}>
  {sanPham.ten}
</Text>

<Text style={styles.moTa}>
  {sanPham.moTa}
</Text>
```

Giá bán được định dạng theo đơn vị tiền Việt Nam:

```javascript
const dinhDangGia = (gia) =>
  gia.toLocaleString('vi-VN') + ' ₫';
```

Nút thêm vào giỏ hàng sử dụng sự kiện `onPress`:

```jsx
<TouchableOpacity
  onPress={() => onThemVaoGio(sanPham)}
>
  <Text>+</Text>
</TouchableOpacity>
```

Khi nhấn nút, thông tin sản phẩm được chuyển về component cha để xử lý.

Việc tách `ProductCard` giúp giao diện sản phẩm đồng nhất và tránh lặp lại code.

**Hình ảnh minh họa:**

![Component ProductCard](images/product-card.png)

### 5.3. Xây dựng component DanhMuc.js

Component `DanhMuc.js` có nhiệm vụ hiển thị các nhóm sản phẩm:

- Tất cả
- Máy ảnh
- Ống kính
- Ánh sáng
- Phụ kiện

Component nhận dữ liệu thông qua Props:

```javascript
export default function DanhMuc({
  dangChon,
  onChon
}) {
```

Trong đó:

- `dangChon`: Danh mục đang được lựa chọn.
- `onChon`: Hàm xử lý khi người dùng chọn danh mục khác.

Danh mục được hiển thị bằng `ScrollView` theo chiều ngang:

```jsx
<ScrollView horizontal showsHorizontalScrollIndicator={false}>
  {/* Các nút danh mục */}
</ScrollView>
```

Khi người dùng nhấn vào một danh mục:

```jsx
onPress={() => onChon(danhMuc)}
```

Component sẽ gửi danh mục được chọn về `App.js`.

Nhờ đó, người dùng có thể thay đổi danh mục sản phẩm ngay trên giao diện.

**Hình ảnh minh họa:**

![Component DanhMuc](images/danh-muc.png)

### 5.4. Xây dựng tập tin màu sắc – mauSac.js

Để giao diện có sự đồng nhất, em tạo tập tin `mauSac.js` nhằm quản lý màu sắc sử dụng trong toàn bộ ứng dụng.

Ví dụ:

```javascript
export const MAU = {
  nen: '#111315',
  nenPhu: '#191C20',
  the: '#202429',
  theNhat: '#292E34',
  vang: '#D9AD68',
  vangNhat: '#F0D4A5',
  trang: '#F6F3ED',
  chuPhu: '#9DA3AA',
  chuMo: '#6F777F',
  vien: '#343A40',
  xanh: '#8EA88A',
  do: '#C87969',
};
```

Trong các component, em import bảng màu:

```javascript
import { MAU } from '../styles/mauSac';
```

Sau đó sử dụng các thuộc tính màu trong `StyleSheet`.

Cách làm này giúp thay đổi màu sắc toàn bộ giao diện thuận tiện hơn và tránh khai báo màu trùng lặp ở nhiều tập tin.

**Hình ảnh minh họa:**

![Bảng màu ứng dụng](images/bang-mau.png)

### 5.5. Xây dựng giao diện và xử lý chức năng – App.js

`App.js` là tập tin chính của ứng dụng. Đây là nơi kết hợp dữ liệu và các component đã xây dựng.

**a. Khai báo trạng thái**

Em sử dụng `useState` để quản lý danh mục đang chọn và danh sách sản phẩm trong giỏ hàng:

```javascript
const [danhMucHienTai, setDanhMucHienTai] =
  useState('Tất cả');

const [gioHang, setGioHang] = useState([]);
```

Ý nghĩa:

- `danhMucHienTai`: Lưu danh mục đang được lựa chọn.
- `gioHang`: Lưu những sản phẩm người dùng đã nhấn thêm vào giỏ hàng.

Khi trạng thái thay đổi, React Native sẽ cập nhật lại giao diện tương ứng.

**b. Lọc sản phẩm theo danh mục**

Để hiển thị đúng sản phẩm theo danh mục được chọn, em sử dụng phương thức `filter()`:

```javascript
const sanPhamHienThi =
  danhMucHienTai === 'Tất cả'
    ? sanPham
    : sanPham.filter(
        (item) => item.danhMuc === danhMucHienTai
      );
```

Giải thích:

- Nếu chọn `Tất cả`, ứng dụng hiển thị toàn bộ sản phẩm.
- Nếu chọn một danh mục cụ thể, phương thức `filter()` kiểm tra thuộc tính `danhMuc` của từng sản phẩm.
- Chỉ những sản phẩm phù hợp mới được đưa vào danh sách hiển thị.

**c. Xử lý thêm sản phẩm vào giỏ hàng**

Em xây dựng hàm:

```javascript
const themVaoGio = (item) => {
  setGioHang((danhSachCu) => [
    ...danhSachCu,
    item
  ]);
};
```

Khi người dùng nhấn nút thêm sản phẩm, hàm sẽ nhận thông tin sản phẩm và thêm vào mảng giỏ hàng.

Số lượng sản phẩm được hiển thị bằng:

```jsx
<Text style={styles.soLuongGio}>
  {gioHang.length}
</Text>
```

Như vậy, mỗi lần thêm sản phẩm, số lượng trên biểu tượng giỏ hàng sẽ tăng lên.

**d. Hiển thị danh sách sản phẩm bằng FlatList**

Em sử dụng `FlatList` để hiển thị danh sách sản phẩm theo hai cột:

```jsx
<FlatList
  data={sanPhamHienThi}
  renderItem={hienThiSanPham}
  keyExtractor={(item) => item.id.toString()}
  numColumns={2}
/>
```

Giải thích:

- `data`: Nhận danh sách sản phẩm cần hiển thị.
- `renderItem`: Xác định component dùng để hiển thị từng sản phẩm.
- `keyExtractor`: Lấy mã sản phẩm làm khóa định danh.
- `numColumns={2}`: Hiển thị hai sản phẩm trên một hàng.

Hàm hiển thị từng sản phẩm:

```jsx
const hienThiSanPham = ({ item }) => (
  <ProductCard
    sanPham={item}
    onThemVaoGio={themVaoGio}
  />
);
```

Ở đây, dữ liệu sản phẩm và hàm thêm vào giỏ hàng được truyền xuống `ProductCard` thông qua Props.

**e. Sắp xếp bố cục bằng ListHeaderComponent**

Phần tiêu đề, banner giới thiệu và danh mục được đặt trong `ListHeaderComponent`.

Cách tổ chức này giúp toàn bộ nội dung đầu trang cuộn cùng danh sách sản phẩm, tránh tình trạng các khu vực cuộn riêng biệt.

**Hình ảnh minh họa:**

![Giao diện chính ProductApp](images/giao-dien-chinh.png)

![Danh sách sản phẩm](images/danh-sach-san-pham.png)

![Lọc sản phẩm](images/loc-san-pham.png)

![Giỏ hàng](images/gio-hang.png)

## 6. Kết quả đạt được

Sau khi hoàn thành, ứng dụng ProductApp có các chức năng chính:

1. Hiển thị danh sách sản phẩm thiết bị nhiếp ảnh.
2. Trình bày thông tin gồm tên, hình ảnh, mô tả và giá bán.
3. Phân chia sản phẩm theo từng danh mục.
4. Lọc sản phẩm khi người dùng lựa chọn danh mục.
5. Thêm sản phẩm vào giỏ hàng bằng nút tương ứng.
6. Cập nhật số lượng sản phẩm đã thêm trên biểu tượng giỏ hàng.
7. Hiển thị danh sách theo dạng hai cột và hỗ trợ cuộn.

Thông qua bài tập, em thực hành được cách chia nhỏ giao diện thành các component, truyền dữ liệu bằng Props, quản lý trạng thái bằng `useState` và sử dụng `FlatList` để hiển thị dữ liệu.

## 7. Những điểm cần lưu ý

Ứng dụng hiện tập trung vào chức năng hiển thị sản phẩm và thao tác thêm sản phẩm vào giỏ hàng. Giỏ hàng mới dừng ở mức đếm số lần thêm, chưa có chức năng thanh toán hoặc quản lý số lượng từng sản phẩm.

Các mục điều hướng phía dưới hiện là phần giao diện minh họa, chưa triển khai chuyển đổi màn hình.

## 8. Kết luận

Qua bài tập ProductApp, em đã thực hành xây dựng một ứng dụng React Native theo hướng chia component để dễ quản lý và tái sử dụng.

Trong quá trình thực hiện, em hiểu rõ hơn cách truyền dữ liệu giữa các component bằng Props, cách quản lý trạng thái với `useState`, cách lọc dữ liệu bằng `filter()` và hiển thị danh sách bằng `FlatList`.

Em lựa chọn thiết kế FRAME GEAR để tạo dấu ấn riêng cho bài tập, đồng thời giúp giao diện phù hợp với chủ đề cửa hàng thiết bị nhiếp ảnh.