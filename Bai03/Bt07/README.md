# BT07 – GPSAPP
## ỨNG DỤNG THEO DÕI HÀNH TRÌNH COASTTRACK

**Sinh viên:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Môn học:** Lập trình ứng dụng di động  
**Tên bài nộp trên Expo:** GPSApp  
**Tên ứng dụng:** CoastTrack

---

## 1. Giới thiệu đề tài

CoastTrack là ứng dụng di động hỗ trợ ghi lại và theo dõi hành trình di chuyển thông qua GPS trên thiết bị. Ứng dụng được xây dựng bằng React Native và Expo.

Ý tưởng giao diện được lấy cảm hứng từ phong cách ứng dụng bản đồ và chia sẻ vị trí trên điện thoại. Giao diện sử dụng tông màu tím, trắng và các màu bổ trợ, kết hợp hình minh họa phong cảnh biển Nha Trang để tạo cảm giác gần gũi với việc khám phá và di chuyển.

Ứng dụng tập trung vào việc lấy vị trí hiện tại, hiển thị thông tin GPS, ghi nhận hành trình, tính toán quãng đường và lưu lại lịch sử để người dùng có thể xem lại.

### Các chức năng chính

- Yêu cầu quyền truy cập vị trí GPS từ thiết bị.
- Lấy và hiển thị tọa độ vĩ độ, kinh độ.
- Hiển thị độ chính xác và thời gian cập nhật vị trí.
- Theo dõi vị trí hiện tại trên bản đồ.
- Bắt đầu và kết thúc ghi hành trình.
- Tính toán tổng quãng đường đã di chuyển.
- Hiển thị thời gian của hành trình.
- Lưu lịch sử hành trình trên thiết bị.
- Xem thông tin chi tiết của từng hành trình.
- Xóa hành trình đã lưu.
- Sao chép tọa độ GPS.
- Xử lý trường hợp người dùng chưa cấp quyền truy cập vị trí.

---

## 2. Công nghệ và thư viện sử dụng

| Công nghệ / Thư viện | Mục đích |
|---|---|
| React Native | Xây dựng giao diện ứng dụng di động |
| Expo | Môi trường phát triển và chạy ứng dụng |
| JavaScript | Xử lý logic chương trình |
| expo-location | Lấy vị trí và theo dõi GPS |
| react-native-maps | Hiển thị bản đồ và vị trí |
| @react-native-async-storage/async-storage | Lưu lịch sử hành trình trên thiết bị |
| expo-clipboard | Sao chép tọa độ GPS |
| expo-linear-gradient | Tạo hiệu ứng chuyển màu |
| @expo/vector-icons | Hiển thị biểu tượng |
| react-native-safe-area-context | Xử lý vùng hiển thị an toàn trên thiết bị |

---

## 3. Liên kết ứng dụng

**Ứng dụng Expo Snack:**

https://snack.expo.dev/@tiendatkh79/gpsapp

Tên bài nộp trên Expo: `GPSApp`

**GitHub – Bt07:**

[Bt07](https://github.com/datvokh79/React-Native/tree/main/Bai03/Bt07)

---

## 4. Cấu trúc thư mục dự án

Dự án được chia thành các thư mục để quản lý giao diện, xử lý dữ liệu và các thành phần dùng chung.

```text
Bt07/
│
├── App.js
│
├── assets/
│   ├── avatar.png
│   └── bien_nha_trang.png
│
├── components/
│   ├── BanDo.js
│   ├── NutBam.js
│   └── ThanhDieuHuong.js
│
├── hooks/
│   └── useHanhTrinh.js
│
├── screens/
│   ├── ChaoMung.js
│   ├── TrangBanDo.js
│   ├── LichSu.js
│   ├── ChiTiet.js
│   └── CaNhan.js
│
├── utils/
│   ├── dinhDang.js
│   └── mauSac.js
│
└── README.md
```

### Giải thích các thư mục

**App.js**

Là tập tin chính của ứng dụng. Tập tin này khởi tạo hook quản lý hành trình, quản lý trạng thái chuyển màn hình và hiển thị các màn hình tương ứng.

**assets/**

Chứa hình ảnh sử dụng trong ứng dụng, bao gồm ảnh đại diện và ảnh minh họa biển Nha Trang ở màn hình chào mừng.

**components/**

Chứa các thành phần giao diện có thể sử dụng lại ở nhiều màn hình như bản đồ, nút bấm và thanh điều hướng.

**hooks/**

Chứa logic xử lý hành trình GPS. Tập tin `useHanhTrinh.js` quản lý trạng thái vị trí, quyền GPS, quá trình ghi hành trình và lịch sử.

**screens/**

Chứa các màn hình chính của ứng dụng. Mỗi màn hình đảm nhận một nhiệm vụ riêng.

**utils/**

Chứa các hàm hỗ trợ định dạng dữ liệu và bảng màu dùng chung.

---

## 5. Phân tích các đoạn code quan trọng

### 5.1. Tập tin App.js – Quản lý hoạt động ứng dụng

Đây là tập tin chính dùng để kết nối các màn hình và quản lý quá trình điều hướng.

**Import các thành phần cần sử dụng**

```javascript
import React, { useState } from 'react';

import {
  StatusBar,
  Text,
  StyleSheet,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { useHanhTrinh } from './hooks/useHanhTrinh';
```

- `React`: sử dụng thư viện React để xây dựng ứng dụng.
- `useState`: tạo và quản lý trạng thái trong component.
- `StatusBar`: điều chỉnh thanh trạng thái của điện thoại.
- `StyleSheet`: quản lý các thuộc tính giao diện.
- `SafeAreaProvider` và `SafeAreaView`: xử lý vùng hiển thị an toàn, tránh giao diện bị che bởi thanh trạng thái hoặc thanh điều hướng.
- `useHanhTrinh`: gọi hook quản lý dữ liệu và hoạt động GPS.

**Khởi tạo dữ liệu và trạng thái điều hướng**

```javascript
const gps = useHanhTrinh();

const [page, setPage] = useState('chaoMung');
const [selected, setSelected] = useState(null);
```

- `gps`: nhận các dữ liệu và hàm xử lý hành trình từ hook `useHanhTrinh`.
- `page`: xác định màn hình hiện tại.
- `selected`: lưu hành trình đang được chọn để xem chi tiết.

**Hàm chuyển màn hình**

```javascript
const go = (next) => {
  setSelected(null);
  setPage(next);
};
```

Khi người dùng chuyển sang một màn hình khác, chương trình đóng phần chi tiết đang xem và cập nhật màn hình mới thông qua `setPage()`.

**Hiển thị màn hình theo trạng thái**

```javascript
{!gps.sanSang ? (
  <Text>Đang tải dữ liệu...</Text>
) : page === 'chaoMung' ? (
  <ChaoMung onStart={() => go('banDo')} />
) : (
  // Hiển thị các màn hình còn lại
)}
```

Đoạn code sử dụng toán tử điều kiện để kiểm tra dữ liệu đã sẵn sàng hay chưa. Nếu chưa, ứng dụng hiển thị thông báo tải dữ liệu. Nếu đã sẵn sàng, chương trình hiển thị màn hình dựa trên giá trị của `page`.

**Ý nghĩa:** App.js đóng vai trò kết nối các thành phần và điều khiển luồng hoạt động chung của ứng dụng.

### 5.2. useHanhTrinh.js – Xử lý GPS và quản lý hành trình

Đây là phần xử lý quan trọng nhất của ứng dụng. Thay vì đặt toàn bộ logic GPS trong màn hình bản đồ, chương trình sử dụng Custom Hook để quản lý riêng.

Hook cung cấp dữ liệu và hàm xử lý cho các màn hình thông qua đối tượng `gps`.

Các dữ liệu được sử dụng trong màn hình bản đồ:

```javascript
const {
  viTri,
  dangGhi,
  diem,
  tong,
  bayGio,
  batDau,
  quyen,
  xinQuyen,
  batDauGhi,
  ketThuc,
} = gps;
```

Giải thích:

| Tên biến / hàm | Chức năng |
|---|---|
| `viTri` | Lưu vị trí GPS hiện tại |
| `dangGhi` | Kiểm tra trạng thái ghi hành trình |
| `diem` | Danh sách các điểm GPS của hành trình |
| `tong` | Tổng quãng đường đã di chuyển |
| `bayGio` | Thời điểm hiện tại dùng để tính thời gian |
| `batDau` | Thời điểm bắt đầu hành trình |
| `quyen` | Trạng thái quyền truy cập vị trí |
| `xinQuyen` | Yêu cầu quyền truy cập GPS |
| `batDauGhi` | Bắt đầu ghi hành trình |
| `ketThuc` | Kết thúc và lưu hành trình |

Hook giúp tách biệt phần xử lý dữ liệu với phần hiển thị giao diện, từ đó dễ quản lý và sửa lỗi hơn.

### 5.3. BanDo.js – Hiển thị bản đồ

Component `BanDo` đảm nhận việc hiển thị bản đồ và vị trí hiện tại.

Component nhận hai dữ liệu chính:

```javascript
<BanDo
  viTri={viTri}
  diem={diem}
/>
```

- `viTri`: truyền tọa độ GPS hiện tại vào bản đồ.
- `diem`: truyền danh sách các điểm đã ghi nhận để thể hiện hành trình.

Việc tách bản đồ thành một component riêng giúp màn hình `TrangBanDo` không phải chứa toàn bộ mã xử lý giao diện bản đồ.

### 5.4. TrangBanDo.js – Theo dõi và ghi hành trình

Đây là màn hình chính để người dùng theo dõi GPS và thực hiện các thao tác ghi hành trình.

**Kiểm tra trạng thái GPS**

```javascript
const c = viTri?.coords;

const gpsSanSang = quyen === 'granted' && !!c;
```

- `viTri?.coords`: lấy thông tin tọa độ nếu vị trí đã tồn tại.
- `quyen === 'granted'`: kiểm tra người dùng đã cấp quyền GPS.
- `!!c`: chuyển dữ liệu tọa độ thành giá trị đúng/sai để kiểm tra có vị trí hay không.

Nhờ đó, ứng dụng chỉ xác định GPS sẵn sàng khi đã có quyền và dữ liệu tọa độ.

**Hiển thị thông số GPS**

```javascript
const thongSo = [
  {
    nhan: 'Vĩ độ',
    giaTri: c?.latitude?.toFixed(5),
  },
  {
    nhan: 'Kinh độ',
    giaTri: c?.longitude?.toFixed(5),
  },
  {
    nhan: 'Chính xác',
    giaTri: c?.accuracy != null
      ? `± ${Math.round(c.accuracy)} m`
      : null,
  },
];
```

Đoạn code tạo danh sách các thông số GPS để hiển thị trên giao diện.

- `latitude`: vĩ độ của vị trí hiện tại.
- `longitude`: kinh độ của vị trí hiện tại.
- `accuracy`: độ chính xác của tọa độ tính bằng mét.
- `toFixed(5)`: giới hạn tọa độ hiển thị ở 5 chữ số thập phân.
- `Math.round()`: làm tròn giá trị độ chính xác.

**Sao chép tọa độ**

```javascript
const saoChep = async () => {
  if (!c) return;

  await Clipboard.setStringAsync(
    `${c.latitude}, ${c.longitude}`
  );

  Alert.alert('Đã sao chép tọa độ');
};
```

- Kiểm tra dữ liệu tọa độ trước khi sao chép.
- `Clipboard.setStringAsync()`: đưa tọa độ vào bộ nhớ tạm.
- `Alert.alert()`: thông báo khi sao chép thành công.

**Xử lý nút bắt đầu và kết thúc hành trình**

```javascript
const xuLyNut = () => {
  if (dangGhi) {
    xacNhanKetThuc();
  } else if (c) {
    batDauGhi();
  } else {
    xinQuyen();
  }
};
```

Chương trình kiểm tra trạng thái hiện tại để xác định thao tác cần thực hiện:

1. Nếu đang ghi hành trình, hiển thị xác nhận kết thúc.
2. Nếu đã có tọa độ GPS, bắt đầu ghi hành trình.
3. Nếu chưa có tọa độ, yêu cầu quyền truy cập GPS.

**Hiển thị bản đồ và bảng điều khiển**

```javascript
<BanDo
  viTri={viTri}
  diem={diem}
/>
```

Component bản đồ nhận dữ liệu vị trí và các điểm hành trình.

```javascript
{dangGhi && (
  <View>
    <Text>{km(tong)}</Text>
    <Text>
      {thoiGian(bayGio - batDau)}
    </Text>
  </View>
)}
```

Khi `dangGhi` có giá trị đúng, giao diện hiển thị tổng quãng đường và thời gian đã thực hiện.

### 5.5. LichSu.js – Quản lý lịch sử hành trình

Màn hình lịch sử hiển thị các hành trình đã lưu trên thiết bị.

**Tính tổng quãng đường**

```javascript
const tongQuangDuong = trips.reduce(
  (tong, hanhTrinh) => tong + hanhTrinh.distance,
  0
);
```

- `reduce()`: duyệt qua danh sách hành trình.
- `tong`: giá trị tổng đang được cộng dồn.
- `hanhTrinh.distance`: quãng đường của từng hành trình.
- `0`: giá trị ban đầu của tổng quãng đường.

Kết quả là tổng quãng đường của tất cả hành trình đã lưu.

**Hiển thị danh sách**

```javascript
{trips.map((trip, index) => (
  <Pressable
    key={trip.id}
    onPress={() => onSelect(trip)}
  >
    {/* Nội dung hành trình */}
  </Pressable>
))}
```

- `map()`: tạo giao diện cho từng hành trình trong danh sách.
- `key={trip.id}`: cung cấp khóa riêng cho từng phần tử.
- `onPress`: khi nhấn vào một hành trình, gọi `onSelect()` để mở thông tin chi tiết.

**Hiển thị thông tin hành trình**

```javascript
<Text>
  {gio(trip.start)}
</Text>

<Text>
  {km(trip.distance)}
</Text>

<Text>
  {thoiGian(trip.end - trip.start)}
</Text>
```

Các hàm định dạng được sử dụng để hiển thị ngày giờ, quãng đường và thời lượng theo cách dễ đọc hơn.

### 5.6. ChiTiet.js – Xem chi tiết và xóa hành trình

Màn hình này nhận dữ liệu hành trình được chọn từ App.js.

```javascript
<ChiTiet
  trip={selected}
  onBack={() => setSelected(null)}
  onDelete={async () => {
    await gps.xoa(selected.id);
    setSelected(null);
  }}
/>
```

- `trip`: truyền thông tin hành trình đang xem.
- `onBack`: đóng màn hình chi tiết.
- `onDelete`: gọi hàm xóa hành trình theo ID, sau đó đóng màn hình chi tiết.

Việc sử dụng ID giúp xác định đúng hành trình cần xóa.

### 5.7. ThanhDieuHuong.js – Điều hướng giữa các màn hình

Component này quản lý thanh tab phía dưới ứng dụng.

Các màn hình được điều hướng gồm:

- Bản đồ.
- Lịch sử.
- Cá nhân.

Component nhận `page` để biết tab nào đang được chọn và `setPage` để thực hiện chuyển màn hình.

Việc tách thanh điều hướng thành component riêng giúp có thể sử dụng lại và quản lý giao diện thuận tiện hơn.

### 5.8. NutBam.js – Thành phần nút bấm dùng chung

Component `NutBam` được sử dụng cho các thao tác như bắt đầu hành trình, kết thúc hành trình và chuyển màn hình.

Ví dụ:

```javascript
<NutBam
  text="Bắt đầu hành trình"
  icon="play"
  onPress={xuLyNut}
/>
```

- `text`: nội dung hiển thị trên nút.
- `icon`: biểu tượng của nút.
- `onPress`: hàm được gọi khi người dùng nhấn nút.

Việc tạo một component dùng chung giúp các nút có giao diện thống nhất và giảm việc viết lại mã.

### 5.9. dinhDang.js – Các hàm xử lý dữ liệu

Tập tin này chứa những hàm hỗ trợ định dạng và tính toán.

**Tính khoảng cách GPS bằng công thức Haversine**

```javascript
export function khoangCach(a, b) {
  const rad = (goc) => (goc * Math.PI) / 180;

  const deltaLat = rad(b.latitude - a.latitude);
  const deltaLon = rad(b.longitude - a.longitude);

  const h =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) *
      Math.cos(rad(b.latitude)) *
      Math.sin(deltaLon / 2) ** 2;

  return (
    6371 *
    2 *
    Math.asin(Math.sqrt(Math.min(1, h)))
  );
}
```

Hàm sử dụng công thức Haversine để tính khoảng cách giữa hai tọa độ trên bề mặt Trái Đất.

- `a`, `b`: hai điểm tọa độ GPS.
- `rad()`: chuyển góc từ độ sang radian.
- `deltaLat`: độ chênh lệch vĩ độ.
- `deltaLon`: độ chênh lệch kinh độ.
- `6371`: bán kính Trái Đất tính bằng km.

Kết quả trả về là khoảng cách giữa hai điểm theo đơn vị kilomet.

**Định dạng quãng đường**

```javascript
export const km = (n) => {
  return `${Number(n || 0).toFixed(2)} km`;
};
```

Chuyển giá trị quãng đường thành chuỗi có hai chữ số thập phân và thêm đơn vị km.

**Định dạng ngày giờ**

```javascript
export const gio = (t) => {
  return new Date(t).toLocaleString('vi-VN');
};
```

Chuyển thời gian thành định dạng ngày giờ theo ngôn ngữ Việt Nam.

**Định dạng thời lượng**

```javascript
export function thoiGian(ms) {
  const tongGiay = Math.max(0, Math.floor(ms / 1000));

  const gio = Math.floor(tongGiay / 3600);
  const phut = Math.floor(tongGiay / 60) % 60;
  const giay = tongGiay % 60;

  return [gio, phut, giay]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
}
```

Hàm chuyển thời gian từ mili giây sang định dạng giờ:phút:giây.

Ví dụ: `3725000` mili giây sẽ được hiển thị thành `01:02:05`.

### 5.10. mauSac.js – Quản lý màu sắc giao diện

```javascript
export const mau = {
  tim: '#6135FF',
  timNhat: '#EAE3FF',
  nen: '#F5F1FC',
  chu: '#101344',
  phu: '#686889',
  trang: '#FFFFFF',
  cyan: '#09C4D0',
  do: '#FF5366',
  xanh: '#18A86B',
  vien: '#E3DDF1',
};
```

Tập tin khai báo bảng màu dùng chung cho ứng dụng.

Thay vì khai báo lại mã màu ở từng màn hình, các component sử dụng `mau.tim`, `mau.nen`, `mau.chu`... Điều này giúp giao diện đồng bộ và dễ thay đổi khi cần thiết.

---

## 6. Hình ảnh giao diện ứng dụng

Các hình ảnh dưới đây minh họa giao diện và các thành phần của CoastTrack trong quá trình xây dựng.

### 6.1. Màn hình chào mừng

**Mô tả:** Hiển thị tên ứng dụng, khẩu hiệu, hình ảnh minh họa biển Nha Trang và nút bắt đầu.

**Thành phần code liên quan:**
- `screens/ChaoMung.js`
- `components/NutBam.js`
- `utils/mauSac.js`

**Hình ảnh minh chứng:**

![Màn hình chào mừng](./images/01 – Màn hình chào mừng.png)

### 6.2. Màn hình bản đồ và GPS

**Mô tả:** Hiển thị bản đồ, vị trí hiện tại, tọa độ, độ chính xác GPS và thời gian cập nhật.

**Thành phần code liên quan:**
- `screens/TrangBanDo.js`
- `components/BanDo.js`
- `hooks/useHanhTrinh.js`

**Hình ảnh minh chứng:**

![Màn hình bản đồ](./images/02 – Màn hình bản đồ.png)

![Thông tin GPS](./images/03 – Thông tin GPS.png)

### 6.3. Màn hình đang ghi hành trình

**Mô tả:** Khi bắt đầu ghi, ứng dụng hiển thị trạng thái ghi, tổng quãng đường và thời gian thực hiện.

**Thành phần code liên quan:**
- `screens/TrangBanDo.js`
- `hooks/useHanhTrinh.js`
- `utils/dinhDang.js`

**Hình ảnh minh chứng:**

![Đang ghi hành trình](./images/04 – Đang ghi hành trình.png)

![Xác nhận kết thúc](./images/05 – Xác nhận kết thúc.png)


### 6.4. Màn hình lịch sử

**Mô tả:** Hiển thị danh sách các chuyến đi đã lưu, tổng quãng đường và số lượng hành trình.

**Thành phần code liên quan:**
- `screens/LichSu.js`
- `utils/dinhDang.js`

**Hình ảnh minh chứng:**

![Lịch sử hành trình](./images/06 – Lịch sử hành trình.png)

### 6.5. Màn hình chi tiết hành trình

**Mô tả:** Hiển thị thông tin của hành trình được chọn và cung cấp thao tác xóa.

**Thành phần code liên quan:**
- `screens/ChiTiet.js`
- `App.js`
- `hooks/useHanhTrinh.js`

**Hình ảnh minh chứng:**

![Chi tiết hành trình](./images/07 – Chi tiết hành trình.png)

### 6.6. Màn hình cá nhân

**Mô tả:** Hiển thị thông tin cá nhân và thống kê liên quan đến các hành trình đã lưu.

**Thành phần code liên quan:**
- `screens/CaNhan.js`
- `components/ThanhDieuHuong.js`

**Hình ảnh minh chứng:**

![Màn hình cá nhân](./images/08 – Màn hình cá nhân.png)

---

## 7. Kiểm thử chức năng

Sau khi hoàn thiện giao diện và xử lý các chức năng, ứng dụng được kiểm tra trên môi trường Expo.

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Khởi động ứng dụng | Đã kiểm tra |
| 2 | Chuyển từ màn hình chào mừng sang bản đồ | Đã kiểm tra |
| 3 | Yêu cầu quyền GPS | Chờ ghi nhận kết quả |
| 4 | Hiển thị tọa độ GPS | Chờ ghi nhận kết quả |
| 5 | Bắt đầu ghi hành trình | Chờ ghi nhận kết quả |
| 6 | Tính quãng đường | Chờ ghi nhận kết quả |
| 7 | Kết thúc và lưu hành trình | Chờ ghi nhận kết quả |
| 8 | Xem lịch sử hành trình | Chờ ghi nhận kết quả |
| 9 | Xem chi tiết và xóa hành trình | Chờ ghi nhận kết quả |
| 10 | Sao chép tọa độ | Chờ ghi nhận kết quả |

---

## 8. Kết luận

Qua quá trình thực hiện Bt07, em đã xây dựng ứng dụng CoastTrack bằng React Native và Expo, áp dụng cách chia component và tổ chức mã nguồn theo từng chức năng.

Trong quá trình làm bài, em đã thực hành sử dụng state, props, Custom Hook, xử lý sự kiện, làm việc với dữ liệu GPS, hiển thị bản đồ và lưu trữ dữ liệu trên thiết bị.

Bài tập giúp em hiểu rõ hơn cách kết hợp giao diện với các chức năng của thiết bị di động, đồng thời rèn luyện cách tổ chức mã nguồn thành các thành phần riêng để thuận tiện cho việc phát triển và bảo trì.

---

**Người thực hiện:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B