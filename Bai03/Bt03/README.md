# Bài 03 - Bài tập 03: Ứng dụng nhận diện kích thước màn hình

## Thông tin sinh viên

- Họ tên: Võ Tiến Đạt
- Lớp: CĐ-CNTT18B
- MSSV: CDCNTT18B09

## 1. Tên ứng dụng

**ScreenApp - LensShelf**

- Công nghệ: React Native, JavaScript.
- Môi trường thực hiện: Expo Snack.
- Link ứng dụng: [Mở ứng dụng ScreenApp trên Expo](https://snack.expo.dev/@tiendatkh79/screenapp)
- GitHub: https://github.com/datvokh79/React-Native
## 2. Mô tả ứng dụng

Trong bài tập này, em xây dựng ứng dụng ScreenApp với
chủ đề thư viện ống kính nhiếp ảnh LensShelf.

Em chọn chủ đề này vì em có sở thích về nhiếp ảnh
và muốn xây dựng giao diện trưng bày các loại ống kính
Canon RF.

Ứng dụng hiển thị danh sách 6 ống kính, thông tin
chiều rộng, chiều cao và hướng màn hình hiện tại.

Khi kích thước cửa sổ thay đổi, ứng dụng tự động
sắp xếp lại danh sách sản phẩm mà không cần tải lại
trang hoặc khởi động lại ứng dụng.

Ngoài ra, em bổ sung chức năng nhấn vào từng ống kính
để xem thông tin chi tiết.

## 3. Các chức năng đã thực hiện

- Hiển thị chiều rộng và chiều cao màn hình.
- Nhận diện hướng màn hình ngang hoặc dọc.
- Hiển thị danh sách 6 ống kính.
- Tự động thay đổi số cột theo chiều rộng cửa sổ.
- Thay đổi cách sắp xếp hình ảnh và thông tin sản phẩm.
- Cập nhật thông số khi kích thước cửa sổ thay đổi.
- Tách các thành phần giao diện thành component riêng.
- Hiển thị chi tiết ống kính khi người dùng nhấn vào thẻ.

## 4. Cấu trúc ứng dụng

```text
ScreenApp/
├── App.js
├── components/
│   ├── DauTrang.js
│   ├── BoSuuTap.js
│   ├── ThongTinManHinh.js
│   ├── TheSanPham.js
│   └── ChiTietSanPham.js
├── data/
│   └── danhSachOngKinh.js
├── styles/
│   └── bangMau.js
└── assets/
```

### Vai trò của từng file

| File | Chức năng |
|---|---|
| App.js | Điều khiển giao diện chính, nhận diện kích thước và số cột. |
| DauTrang.js | Hiển thị logo và tên ứng dụng. |
| BoSuuTap.js | Hiển thị banner bộ sưu tập Canon RF. |
| ThongTinManHinh.js | Hiển thị thông số màn hình hiện tại. |
| TheSanPham.js | Hiển thị từng thẻ ống kính và thay đổi bố cục. |
| ChiTietSanPham.js | Hiển thị cửa sổ chi tiết ống kính. |
| danhSachOngKinh.js | Lưu dữ liệu của 6 ống kính. |
| bangMau.js | Khai báo màu sắc dùng chung cho ứng dụng. |

## 5. Cách nhận diện kích thước màn hình

### 5.1. Lấy chiều rộng và chiều cao

Trong file `App.js`, em sử dụng hook
`useWindowDimensions` của React Native.

```javascript
import { useWindowDimensions } from 'react-native';

const { width, height } = useWindowDimensions();
```

Trong đó:

- `width`: Chiều rộng cửa sổ hiện tại.
- `height`: Chiều cao cửa sổ hiện tại.

Hook này giúp ứng dụng lấy kích thước cửa sổ và
tự cập nhật khi kích thước thay đổi.

Nhờ đó, giao diện có thể tự điều chỉnh khi xoay
thiết bị hoặc thay đổi kích thước cửa sổ trình duyệt.

### 5.2. Xác định hướng màn hình

```javascript
const huong = width > height ? 'ngang' : 'dọc';
```

Em so sánh chiều rộng và chiều cao để xác định
hướng hiển thị.

- Nếu chiều rộng lớn hơn chiều cao: hướng ngang.
- Nếu chiều rộng nhỏ hơn hoặc bằng chiều cao:
  hiển thị hướng dọc theo quy ước của ứng dụng.

Giá trị `huong` được truyền vào component
`ThongTinManHinh` để hiển thị trên giao diện.

### 5.3. Xác định số cột

```javascript
const soCot = width < 600 ? 1 : width < 900 ? 2 : 3;
```

Em chia bố cục thành các mức theo chiều rộng cửa sổ.

| Chiều rộng | Số cột |
|---|---|
| Dưới 600 | 1 cột |
| Từ 600 đến dưới 900 | 2 cột |
| Từ 900 trở lên | 3 cột |

Các ngưỡng trên là mức em lựa chọn để bố cục
phù hợp với không gian hiển thị.

Khi chiều rộng thay đổi, biến `soCot` được tính lại
và truyền xuống các thẻ sản phẩm.

### 5.4. Tính chiều rộng của thẻ sản phẩm

```javascript
const leTrang = 18;
const khoangCach = 12;

const rongNoiDung = Math.min(width, 1200);

const chieuRongThe =
  (rongNoiDung -
    leTrang * 2 -
    khoangCach * (soCot - 1)) / soCot;
```

Đầu tiên, em giới hạn chiều rộng nội dung tối đa
là 1200 để giao diện không bị kéo quá dài.

Sau đó, em trừ phần lề hai bên và khoảng cách
giữa các cột.

Cuối cùng, chia phần chiều rộng còn lại cho
số cột để các thẻ có kích thước bằng nhau.

## 6. Các component trong ứng dụng

### 6.1. Component DauTrang

File: `components/DauTrang.js`

Component này hiển thị phần đầu ứng dụng gồm:

- Biểu tượng khẩu độ ống kính.
- Tên thương hiệu LensShelf.
- Biểu tượng máy ảnh.

```javascript
<View style={styles.thuongHieu}>
  <View style={styles.logo}>
    <Ionicons
      name="aperture-outline"
      size={28}
      color={bangMau.trang}
    />
  </View>

  <Text style={styles.ten}>LensShelf.</Text>
</View>
```

Em sử dụng `View` để chứa biểu tượng và tên
ứng dụng trên cùng một hàng.

Thuộc tính `flexDirection: 'row'` giúp các thành
phần được sắp xếp theo chiều ngang.

```javascript
thuongHieu: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
},
```

Khi kích thước cửa sổ thay đổi, phần đầu trang
vẫn giữ bố cục ngang và được căn chỉnh theo
chiều rộng của vùng nội dung.

### 6.2. Component BoSuuTap

File: `components/BoSuuTap.js`

Component này hiển thị banner bộ sưu tập Canon RF.

Banner gồm tên bộ sưu tập, mô tả, số lượng
ống kính và hình ảnh ống kính nổi bật.

Trong `App.js`, em truyền dữ liệu ống kính thứ 6
vào component.

```javascript
<BoSuuTap sanPham={danhSachOngKinh[5]} />
```

Trong component, hình ảnh được hiển thị bằng:

```javascript
<Image
  source={sanPham.anh}
  style={styles.anh}
  resizeMode="contain"
/>
```

Phần banner sử dụng bố cục ngang:

```javascript
khung: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: bangMau.theSanPham,
  borderRadius: 24,
  padding: 20,
  minHeight: 168,
},
```

Em sử dụng `flexDirection: 'row'` để phần nội dung
nằm bên trái và hình ảnh nằm bên phải.

Chiều rộng hình ảnh được khai báo theo phần trăm:

```javascript
anh: {
  width: '44%',
  height: 140,
},
```

Nhờ đó, chiều rộng hình ảnh có thể thay đổi theo
chiều rộng của banner.

**Hình ảnh component bộ sưu tập:**

![Component bộ sưu tập](images/bo-suu-tap.png)

### 6.3. Component ThongTinManHinh

File: `components/ThongTinManHinh.js`

Component này có nhiệm vụ hiển thị:

- Chiều rộng cửa sổ.
- Chiều cao cửa sổ.
- Hướng màn hình.
- Số cột đang sử dụng.

Trong `App.js`, em truyền các giá trị thông qua props.

```javascript
<ThongTinManHinh
  chieuRong={Math.round(width)}
  chieuCao={Math.round(height)}
  huong={huong}
  soCot={soCot}
/>
```

Sử dụng `Math.round()` để làm tròn thông số
chiều rộng và chiều cao khi hiển thị.

Trong component, em nhận các props:

```javascript
export default function ThongTinManHinh({
  chieuRong,
  chieuCao,
  huong,
  soCot,
}) {
```

Các thông số được hiển thị bằng `Text`:

```javascript
<Text style={styles.giaTri}>{chieuRong}</Text>

<Text style={styles.giaTri}>{chieuCao}</Text>

<Text style={styles.giaTri}>{soCot} cột</Text>
```

Khi thay đổi kích thước cửa sổ, các giá trị
được cập nhật theo kích thước mới.

**Hình ảnh thông số màn hình nhỏ:**

![Thông số màn hình nhỏ](images/thong-so-man-hinh-nho.png)

**Hình ảnh thông số màn hình rộng:**

![Thông số màn hình rộng](images/thong-so-man-hinh-rong.png)

### 6.4. Component TheSanPham

File: `components/TheSanPham.js`

Đây là component chính trong việc thay đổi
bố cục danh sách sản phẩm.

Mỗi thẻ gồm:

- Hình ảnh ống kính.
- Phân loại.
- Tên ống kính.
- Tiêu cự và khẩu độ.
- Biểu tượng mở chi tiết.

Component nhận các props:

```javascript
export default function TheSanPham({
  sanPham,
  soCot,
  chieuRongThe,
  khiNhan,
}) {
  const manHinhNho = soCot === 1;
```

Biến `manHinhNho` dùng để kiểm tra xem
giao diện có đang hiển thị một cột hay không.

#### Trường hợp màn hình nhỏ

Khi chỉ có một cột, em hiển thị hình ảnh
bên trái và thông tin bên phải.

```javascript
theNgang: {
  flexDirection: 'row',
  alignItems: 'center',
},

anhNgang: {
  width: '38%',
  height: 132,
  margin: 10,
  borderRadius: 16,
  padding: 8,
},
```

#### Trường hợp màn hình rộng

Khi có từ hai cột trở lên, thẻ sản phẩm
hiển thị theo chiều dọc.

Hình ảnh nằm phía trên, tên và thông số
sản phẩm nằm phía dưới.

```javascript
vungAnh: {
  height: 165,
  backgroundColor: bangMau.nenHinhAnh,
  alignItems: 'center',
  justifyContent: 'center',
  padding: 14,
},
```

Em sử dụng điều kiện để áp dụng style:

```javascript
style={({ pressed }) => [
  styles.the,
  { width: chieuRongThe },
  manHinhNho && styles.theNgang,
  pressed && styles.dangNhan,
]}
```

Nếu `manHinhNho` có giá trị đúng thì thẻ
chuyển sang bố cục ngang.

Nếu không, thẻ sử dụng bố cục dọc mặc định.

Khi nhấn vào thẻ, hiệu ứng `dangNhan`
giúp người dùng nhận biết thao tác.

```javascript
dangNhan: {
  opacity: 0.78,
  transform: [{ scale: 0.985 }],
},
```

**Giao diện thẻ sản phẩm khi hiển thị 1 cột:**

![Thẻ sản phẩm 1 cột](images/man-hinh-1-cot.png)

**Giao diện thẻ sản phẩm khi hiển thị 2 cột:**

![Thẻ sản phẩm 2 cột](images/man-hinh-2-cot.png)

### 6.5. Component ChiTietSanPham

File: `components/ChiTietSanPham.js`

Khi người dùng nhấn vào một ống kính,
ứng dụng mở cửa sổ chi tiết bằng `Modal`.

Nội dung gồm:

- Hình ảnh ống kính.
- Tên và phân loại.
- Mô tả.
- Tiêu cự.
- Khẩu độ.
- Ngàm ống kính.

Trong `App.js`, em sử dụng `useState`
để lưu sản phẩm đang được chọn.

```javascript
const [sanPhamChon, setSanPhamChon] =
  useState(null);
```

Khi nhấn vào sản phẩm:

```javascript
<TheSanPham
  key={sanPham.id}
  sanPham={sanPham}
  soCot={soCot}
  chieuRongThe={chieuRongThe}
  khiNhan={setSanPhamChon}
/>
```

Component chi tiết được hiển thị khi có
sản phẩm được chọn.

```javascript
<ChiTietSanPham
  sanPham={sanPhamChon}
  khiDong={() => setSanPhamChon(null)}
/>
```

Trong component chi tiết, em sử dụng:

```javascript
<Modal
  visible={!!sanPham}
  animationType="slide"
  transparent
  onRequestClose={khiDong}
>
```

Khi người dùng nhấn nút quay lại, giá trị
`sanPhamChon` được đưa về `null` và cửa sổ
chi tiết đóng lại.

**Hình ảnh giao diện chi tiết:**

![Chi tiết ống kính](images/chi-tiet.png)

## 7. Hiển thị danh sách sản phẩm

Trong file `data/danhSachOngKinh.js`,
em khai báo dữ liệu của 6 ống kính.

Mỗi ống kính có các thuộc tính:

- id: Mã sản phẩm.
- ten: Tên ống kính.
- loai: Phân loại.
- tieuCu: Tiêu cự.
- khauDo: Khẩu độ.
- moTa: Mô tả sản phẩm.
- anh: Hình ảnh sản phẩm.

Ví dụ:

```javascript
{
  id: '01',
  ten: 'RF 50mm f/1.8 STM',
  loai: 'Tiêu chuẩn',
  tieuCu: '50mm',
  khauDo: 'f/1.8',
  moTa: 'Ống kính nhỏ gọn, phù hợp chụp chân dung, đời thường và du lịch.',
  anh: require('../assets/rf50.png'),
}
```

Trong `App.js`, em sử dụng `map()` để
duyệt danh sách và tạo các component sản phẩm.

```javascript
<View style={styles.danhSach}>
  {danhSachOngKinh.map((sanPham) => (
    <TheSanPham
      key={sanPham.id}
      sanPham={sanPham}
      soCot={soCot}
      chieuRongThe={chieuRongThe}
      khiNhan={setSanPhamChon}
    />
  ))}
</View>
```

Style của danh sách:

```javascript
danhSach: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: khoangCach,
},
```

Trong đó:

- `flexDirection: 'row'`: Sắp xếp sản phẩm
  theo chiều ngang.
- `flexWrap: 'wrap'`: Cho phép các thẻ
  xuống hàng khi hết không gian.
- `gap`: Tạo khoảng cách giữa các thẻ.

Kết hợp với chiều rộng thẻ đã tính toán,
danh sách sẽ tự thay đổi số cột.

## 8. Kết quả thay đổi giao diện

### 8.1. Giao diện 1 cột

Khi chiều rộng cửa sổ dưới 600, danh sách
hiển thị một cột.

Mỗi thẻ có hình ảnh bên trái, thông tin
sản phẩm bên phải.

![Giao diện 1 cột](images/man-hinh-1-cot.png)

### 8.2. Giao diện 2 cột

Khi chiều rộng cửa sổ từ 600 đến dưới 900,
danh sách chuyển sang hai cột.

Hình ảnh nằm phía trên và thông tin sản phẩm
nằm phía dưới mỗi thẻ.

![Giao diện 2 cột](images/man-hinh-2-cot.png)

### 8.3. So sánh hai bố cục

| Thành phần | Giao diện 1 cột | Giao diện 2 cột |
|---|---|---|
| Danh sách | Một sản phẩm mỗi hàng | Hai sản phẩm mỗi hàng |
| Hình ảnh | Bên trái | Phía trên |
| Thông tin | Bên phải | Phía dưới |
| Chiều rộng thẻ | Theo toàn bộ hàng | Chia đều hai cột |
| Thông số màn hình | Cập nhật theo cửa sổ | Cập nhật theo cửa sổ |

Khi thay đổi chiều rộng cửa sổ, ứng dụng
tự cập nhật thông số và bố cục mà không
cần chỉnh sửa lại code.

## 9. Kết luận

Qua bài tập này, em hiểu được cách sử dụng
`useWindowDimensions` để nhận diện kích thước
cửa sổ trong React Native.

Em cũng biết cách kết hợp Flexbox, điều kiện
và props để xây dựng giao diện thích ứng
với nhiều kích thước màn hình.

Việc tách giao diện thành các component giúp
code dễ quản lý, tái sử dụng và chỉnh sửa hơn.