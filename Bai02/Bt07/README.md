# BÀI TẬP 07 – ỨNG DỤNG ĐẶT LỊCH DỊCH VỤ

## 1. Thông tin bài tập

- **Tên bài nộp:** BookingApp
- **Tên ứng dụng:** NhaTrang Studio
- **Môn học:** React Native
- **Sinh viên:** Võ Tiến Đạt
- **Lớp:** CĐ-CNTT18B
- **Mã sinh viên:** CDCNTT18B09
- **Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang

### Link ứng dụng Expo

[Truy cập ứng dụng BookingApp trên Expo](https://snack.expo.dev/@tiendatkh79/bookingapp)

## 2. Giới thiệu ứng dụng

BookingApp là ứng dụng mô phỏng quy trình đặt lịch chụp ảnh tại studio với tên thương hiệu **NhaTrang Studio**.

Ứng dụng được xây dựng dựa trên ý tưởng dịch vụ nhiếp ảnh tại thành phố biển Nha Trang. Giao diện lấy cảm hứng từ màu sắc của biển, bãi cát và ánh nắng, tạo cảm giác trẻ trung, hiện đại và phù hợp với lĩnh vực nhiếp ảnh.

Thông điệp của ứng dụng:

> Lưu giữ khoảnh khắc, chạm vào sắc biển.

Người dùng có thể xem các dịch vụ chụp ảnh, lựa chọn gói chụp, chọn ngày và giờ, nhập thông tin khách hàng và xác nhận lịch đặt.

Ứng dụng hiện sử dụng dữ liệu mẫu để mô phỏng quy trình đặt lịch, chưa kết nối cơ sở dữ liệu hoặc hệ thống thanh toán thực tế.

## 3. Mục tiêu thực hiện

Thông qua bài tập này, em thực hành và tìm hiểu các kiến thức sau:

- Xây dựng ứng dụng React Native có nhiều màn hình.
- Sử dụng Stack Navigation để chuyển đổi giữa các màn hình.
- Truyền dữ liệu giữa các màn hình bằng `route.params`.
- Sử dụng `useState` để quản lý trạng thái.
- Sử dụng `TextInput` để nhập thông tin khách hàng.
- Sử dụng `Pressable` để tạo các nút và vùng tương tác.
- Chia giao diện thành các component riêng biệt để dễ quản lý.
- Truyền dữ liệu giữa component cha và component con thông qua `props`.
- Sử dụng hình ảnh lưu trong thư mục assets.

## 4. Giao diện và màu sắc

Ứng dụng sử dụng phong cách thiết kế Coastal Editorial, kết hợp hình ảnh chụp ngoài biển và ảnh chân dung trong studio.

### Bảng màu sử dụng

| Màu sắc | Mã màu | Công dụng |
|---|---|---|
| Ocean Blue | `#087E8B` | Màu chủ đạo |
| Deep Sea | `#075B66` | Màu nhấn |
| Turquoise | `#35B8B0` | Thành phần phụ |
| Beach Sand | `#F3E7D3` | Nền trang trí |
| Pearl White | `#FAFCF9` | Nền giao diện |
| Sunshine | `#FFC857` | Điểm nhấn |
| Dark Text | `#20343A` | Nội dung chữ |

Các màu được khai báo tập trung trong `styles/colors.js`. Việc này giúp thống nhất màu sắc giữa các màn hình và thuận tiện khi muốn thay đổi giao diện.

## 5. Chức năng chính

### 5.1. Màn hình trang chủ – HomeScreen

- Hiển thị banner giới thiệu NhaTrang Studio.
- Hiển thị danh sách các dịch vụ chụp ảnh.
- Mỗi dịch vụ có hình ảnh, tên dịch vụ, thời lượng và giá tiền.
- Nhấn vào một dịch vụ để xem thông tin chi tiết.

### 5.2. Màn hình chi tiết dịch vụ – ServiceDetailScreen

- Hiển thị hình ảnh dịch vụ được chọn.
- Hiển thị tên, mô tả, thời lượng và giá.
- Cho phép người dùng chuyển sang bước đặt lịch.

### 5.3. Màn hình đặt lịch – BookingScreen

- Chọn ngày chụp.
- Chọn khung giờ chụp.
- Nhập tên khách hàng.
- Xem lại thông tin dịch vụ và lịch dự kiến.
- Kiểm tra thông tin trước khi xác nhận.

### 5.4. Màn hình xác nhận – ConfirmationScreen

- Hiển thị thông báo đặt lịch thành công.
- Hiển thị mã đặt lịch.
- Hiển thị thông tin khách hàng và dịch vụ đã chọn.
- Cho phép quay lại chỉnh sửa thông tin.
- Cho phép trở về trang chủ.

## 6. Cấu trúc thư mục dự án

```text
BookingApp/
│
├── App.js
│
├── navigation/
│   └── AppNavigator.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── ServiceDetailScreen.js
│   ├── BookingScreen.js
│   └── ConfirmationScreen.js
│
├── components/
│   ├── ServiceCard.js
│   ├── DateSelector.js
│   ├── TimeSlot.js
│   └── BookingSummary.js
│
├── data/
│   └── dichVu.js
│
├── styles/
│   └── colors.js
│
└── assets/
    ├── banner.jpg
    ├── chan_dung.jpg
    ├── ao_dai.jpg
    ├── couple.jpg
    ├── sunset.jpg
    ├── nghe_thuat.jpg
    └── gia_dinh.jpg
```

### Giải thích cấu trúc

- `App.js`: Tập tin chính, khởi chạy ứng dụng.
- `navigation/`: Chứa cấu hình điều hướng giữa các màn hình.
- `screens/`: Chứa các màn hình chính của ứng dụng.
- `components/`: Chứa các thành phần giao diện được tách riêng để tái sử dụng.
- `data/`: Chứa dữ liệu mẫu của các dịch vụ.
- `styles/`: Chứa các giá trị màu sắc dùng chung.
- `assets/`: Chứa hình ảnh được sử dụng trong ứng dụng.

## 7. Giải thích các đoạn code và thành phần quan trọng

### 7.1. Tập tin App.js

Đây là tập tin đầu vào của ứng dụng. Trong tập tin này, em gọi thành phần điều hướng để hiển thị các màn hình.

```javascript
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return <AppNavigator />;
}
```

**Giải thích:**

- `import`: Nhập thành phần điều hướng từ thư mục navigation.
- `App()`: Thành phần chính của ứng dụng.
- `return`: Trả về giao diện AppNavigator.
- `export default`: Cho phép tập tin khác sử dụng thành phần App.

Nhờ cách tổ chức này, phần App.js không cần chứa toàn bộ giao diện và logic của các màn hình.

### 7.2. Tập tin AppNavigator.js

Tập tin này sử dụng Stack Navigation để quản lý việc chuyển đổi giữa các màn hình.

Các màn hình được đăng ký trong Stack Navigator gồm:

- Home: Trang chủ.
- ServiceDetail: Chi tiết dịch vụ.
- Booking: Đặt lịch.
- Confirmation: Xác nhận đặt lịch.

**Các kiến thức được sử dụng:**

- `NavigationContainer`: Quản lý trạng thái điều hướng của ứng dụng.
- `createNativeStackNavigator`: Tạo bộ điều hướng dạng Stack.
- `Stack.Screen`: Đăng ký từng màn hình.
- `navigation.navigate()`: Chuyển sang màn hình khác.
- `navigation.goBack()`: Quay lại màn hình trước đó.

Việc sử dụng Stack Navigation giúp người dùng di chuyển theo đúng trình tự đặt lịch và có thể quay lại chỉnh sửa khi cần.

### 7.3. Tập tin dichVu.js

Đây là nơi lưu trữ dữ liệu mẫu của các dịch vụ chụp ảnh.

Mỗi dịch vụ có các thông tin cơ bản:

- `id`: Mã định danh dịch vụ.
- `ten`: Tên dịch vụ.
- `loai`: Phân loại dịch vụ.
- `thoiLuong`: Thời lượng chụp.
- `gia`: Giá dịch vụ.
- `anh`: Hình ảnh minh họa.
- `moTa`: Nội dung giới thiệu dịch vụ.

Danh sách dịch vụ gồm:

| STT | Tên dịch vụ | Thời lượng | Giá |
|---|---|---:|---:|
| 1 | Chân dung nàng thơ | 45 phút | 350.000đ |
| 2 | Áo dài bên biển | 60 phút | 500.000đ |
| 3 | Couple - Khoảnh khắc đôi | 90 phút | 750.000đ |
| 4 | Sunset Portrait | 60 phút | 600.000đ |
| 5 | Chân dung nghệ thuật | 60 phút | 550.000đ |
| 6 | Family - Gia đình | 90 phút | 850.000đ |

Dữ liệu được lưu dưới dạng mảng các đối tượng JavaScript. Các màn hình có thể sử dụng lại dữ liệu này thay vì khai báo thông tin dịch vụ nhiều lần.

Hình ảnh được gọi bằng `require()` để sử dụng trực tiếp các tập tin trong thư mục assets.

### 7.4. Component ServiceCard.js

`ServiceCard` là component dùng để hiển thị một dịch vụ trên trang chủ.

Component nhận dữ liệu dịch vụ thông qua `props`.

**Các thành phần chính:**

- `Image`: Hiển thị hình ảnh dịch vụ.
- `Text`: Hiển thị tên, thời lượng và giá.
- `Pressable`: Tạo vùng có thể nhấn để xem chi tiết.
- `onPress`: Gọi hàm xử lý khi người dùng chọn dịch vụ.

Ví dụ cách sử dụng:

```javascript
<ServiceCard
  item={item}
  onPress={() => navigation.navigate('ServiceDetail', { dichVu: item })}
/>
```

**Giải thích:**

- `item={item}`: Truyền thông tin dịch vụ vào component.
- `onPress`: Truyền hàm xử lý sự kiện.
- `navigation.navigate()`: Chuyển đến màn hình chi tiết.
- `{ dichVu: item }`: Gửi thông tin dịch vụ được chọn qua route params.

Việc tạo riêng ServiceCard giúp giao diện danh sách dịch vụ gọn gàng và dễ tái sử dụng.

### 7.5. Màn hình HomeScreen.js

Đây là màn hình đầu tiên khi mở ứng dụng.

Các thành phần chính:

- Banner giới thiệu studio.
- Tiêu đề và nội dung giới thiệu.
- Danh sách dịch vụ.
- Các ServiceCard được hiển thị từ dữ liệu trong `dichVu.js`.

Màn hình sử dụng `FlatList` để hiển thị danh sách dịch vụ.

**Ưu điểm của FlatList:**

- Hiển thị dữ liệu theo danh sách.
- Tái sử dụng component cho từng phần tử.
- Phù hợp khi danh sách có nhiều dữ liệu hơn so với việc viết thủ công từng thẻ.

### 7.6. Màn hình ServiceDetailScreen.js

Màn hình nhận thông tin dịch vụ từ màn hình HomeScreen thông qua `route.params`.

Ví dụ:

```javascript
const { dichVu } = route.params;
```

**Giải thích:**

- `route`: Chứa thông tin của màn hình hiện tại.
- `params`: Chứa dữ liệu được truyền từ màn hình trước.
- `dichVu`: Đối tượng dịch vụ người dùng đã chọn.

Màn hình sử dụng dữ liệu này để hiển thị hình ảnh, tên dịch vụ, thời lượng, giá và mô tả.

Khi người dùng nhấn nút đặt lịch, ứng dụng chuyển sang BookingScreen và tiếp tục truyền thông tin dịch vụ.

### 7.7. Component DateSelector.js

`DateSelector` là component hỗ trợ người dùng chọn ngày chụp.

Component hiển thị các ngày liên tiếp bắt đầu từ ngày hiện tại.

**Kiến thức được sử dụng:**

- `Date`: Xử lý thông tin ngày tháng.
- `useState`: Lưu ngày đang được chọn.
- `Pressable`: Tạo các nút chọn ngày.
- `props`: Nhận ngày hiện tại và hàm xử lý từ component cha.

Khi người dùng chọn một ngày, component gọi hàm được truyền qua props để cập nhật trạng thái tại BookingScreen.

### 7.8. Component TimeSlot.js

`TimeSlot` là component hiển thị các khung giờ chụp có sẵn.

Các khung giờ mẫu:

- 08:00
- 09:30
- 11:00
- 13:00
- 14:30
- 16:00

Người dùng có thể nhấn vào từng khung giờ để lựa chọn.

Component sử dụng `Pressable` để xử lý thao tác nhấn và thay đổi giao diện theo trạng thái được chọn.

### 7.9. Màn hình BookingScreen.js

Đây là màn hình xử lý thông tin đặt lịch.

Component sử dụng `useState` để quản lý các dữ liệu:

- Ngày chụp.
- Giờ chụp.
- Tên khách hàng.

Ví dụ:

```javascript
const [gio, setGio] = useState('');
const [tenKhachHang, setTenKhachHang] = useState('');
```

**Giải thích:**

- `useState`: Hook dùng để quản lý trạng thái trong function component.
- `gio`: Lưu khung giờ đang chọn.
- `setGio`: Cập nhật khung giờ.
- `tenKhachHang`: Lưu tên khách hàng.
- `setTenKhachHang`: Cập nhật tên khi người dùng nhập dữ liệu.

Ứng dụng sử dụng `TextInput` để nhập tên khách hàng.

```javascript
<TextInput
  value={tenKhachHang}
  onChangeText={setTenKhachHang}
/>
```

**Giải thích:**

- `value`: Hiển thị nội dung hiện tại của ô nhập.
- `onChangeText`: Nhận nội dung mới khi người dùng nhập.
- `setTenKhachHang`: Cập nhật trạng thái tên khách hàng.

Khi nhấn nút xác nhận, ứng dụng kiểm tra thông tin trước khi chuyển sang màn hình tiếp theo.

Các điều kiện kiểm tra gồm:

- Phải chọn ngày chụp.
- Không chọn ngày trong quá khứ.
- Phải chọn khung giờ.
- Phải nhập tên khách hàng.

Sau khi hợp lệ, ứng dụng tạo một đối tượng booking chứa thông tin đặt lịch và mã đặt lịch.

Ví dụ cấu trúc dữ liệu:

```javascript
const booking = {
  dichVu,
  ngay,
  gio,
  tenKhachHang: tenKhachHang.trim(),
  maDatLich: 'NT' + Date.now().toString().slice(-8),
};
```

**Giải thích:**

- `dichVu`: Thông tin dịch vụ đã chọn.
- `ngay`: Ngày chụp.
- `gio`: Khung giờ chụp.
- `tenKhachHang.trim()`: Loại bỏ khoảng trắng thừa ở đầu và cuối tên.
- `Date.now()`: Lấy thời gian hiện tại.
- `slice(-8)`: Lấy 8 ký tự cuối để tạo phần mã đặt lịch.

Sau đó, dữ liệu được truyền đến ConfirmationScreen bằng:

```javascript
navigation.navigate('Confirmation', { booking });
```

### 7.10. Component BookingSummary.js

`BookingSummary` là component dùng để hiển thị thông tin tổng hợp của lịch đặt.

Các thông tin có thể hiển thị:

- Tên dịch vụ.
- Ngày chụp.
- Giờ chụp.
- Tên khách hàng.
- Giá dịch vụ.
- Mã đặt lịch khi đã được tạo.

Component này được sử dụng ở bước đặt lịch và bước xác nhận để người dùng dễ kiểm tra lại thông tin.

Việc tách BookingSummary thành component riêng giúp tránh lặp lại phần giao diện hiển thị thông tin đặt lịch.

### 7.11. Màn hình ConfirmationScreen.js

Màn hình này nhận toàn bộ thông tin đặt lịch từ BookingScreen.

```javascript
const { booking } = route.params;
```

Sau đó, thông tin được truyền vào BookingSummary để hiển thị.

Các thao tác chính:

- Hiển thị thông báo đặt lịch thành công.
- Hiển thị mã đặt lịch.
- Cho phép quay lại màn hình trước để chỉnh sửa.
- Cho phép trở về trang chủ.

Nút chỉnh sửa sử dụng `navigation.goBack()` để quay lại màn hình đặt lịch.

Nút trở về trang chủ sử dụng điều hướng về màn hình Home.

## 8. Luồng hoạt động của ứng dụng

Quy trình sử dụng BookingApp được thực hiện theo các bước:

1. Người dùng mở ứng dụng và truy cập trang chủ.
2. Chọn một dịch vụ chụp ảnh trong danh sách.
3. Xem thông tin chi tiết dịch vụ.
4. Nhấn nút đặt lịch.
5. Chọn ngày chụp và khung giờ.
6. Nhập tên khách hàng.
7. Kiểm tra thông tin và nhấn xác nhận.
8. Ứng dụng kiểm tra dữ liệu đầu vào.
9. Nếu thông tin hợp lệ, ứng dụng chuyển sang màn hình xác nhận.
10. Người dùng có thể chỉnh sửa hoặc trở về trang chủ.

## 9. Hình ảnh giao diện và các thành phần Component

Phần này dùng để minh họa kết quả thực hiện và sự thay đổi giao diện trong quá trình xây dựng ứng dụng.

Em bổ sung ảnh chụp trực tiếp từ Expo Snack sau khi chạy ứng dụng.

### 9.1. Giao diện trang chủ

![Giao diện trang chủ](./screenshots/01-trang-chu.png)

Màn hình hiển thị banner NhaTrang Studio và danh sách các dịch vụ chụp ảnh. Các thẻ dịch vụ được tạo từ component ServiceCard.

### 9.2. Giao diện chi tiết dịch vụ

![Giao diện chi tiết dịch vụ](./screenshots/02-chi-tiet-dich-vu.png)

Hiển thị hình ảnh, tên, thời lượng, giá và mô tả của dịch vụ được chọn.

### 9.3. Giao diện đặt lịch

![Giao diện đặt lịch](./screenshots/03-dat-lich.png)

![Giao diện đặt lịch](./screenshots/03.1-dat-lich.png)

Người dùng lựa chọn ngày, giờ và nhập tên khách hàng. DateSelector, TimeSlot và BookingSummary được sử dụng để chia giao diện thành các thành phần riêng biệt.

### 9.4. Giao diện xác nhận

![Giao diện xác nhận](./screenshots/04-xac-nhan.png)

![Giao diện xác nhận](./screenshots/04.1-xac-nhan.png)

Hiển thị thông tin đặt lịch sau khi người dùng hoàn tất các bước nhập liệu.

### 9.5. Hình ảnh các Component

![Component ServiceCard](./screenshots/05-service-card.png)

*ServiceCard – Thành phần hiển thị thông tin từng dịch vụ.*

![Component DateSelector](./screenshots/06-date-selector.png)

*DateSelector – Thành phần lựa chọn ngày chụp.*

![Component TimeSlot](./screenshots/07-time-slot.png)

*TimeSlot – Thành phần lựa chọn khung giờ.*

![Component BookingSummary](./screenshots/08-booking-summary.png)

*BookingSummary – Thành phần tổng hợp thông tin đặt lịch.*

**Lưu ý:** Các ảnh minh họa trên cần được chụp và lưu đúng tên trong thư mục `screenshots` trước khi nộp bài. Nếu có ảnh giao diện trước và sau khi chỉnh sửa component, em có thể bổ sung thêm để thể hiện quá trình thay đổi giao diện.

## 10. Công nghệ và kiến thức sử dụng

| Công nghệ / Thành phần | Công dụng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng di động |
| JavaScript | Xử lý dữ liệu và logic |
| Expo | Chạy và kiểm tra ứng dụng |
| React Navigation | Điều hướng giữa các màn hình |
| Stack Navigation | Quản lý luồng màn hình |
| useState | Quản lý trạng thái |
| Props | Truyền dữ liệu giữa các component |
| TextInput | Nhập thông tin khách hàng |
| Pressable | Xử lý thao tác nhấn |
| FlatList | Hiển thị danh sách dịch vụ |
| Image | Hiển thị hình ảnh |

## 11. Cách chạy ứng dụng

Nếu chạy dự án trên Expo Snack:

1. Mở đường dẫn Expo của ứng dụng.
2. Chờ Expo tải các thành phần cần thiết.
3. Chọn môi trường xem trước phù hợp.
4. Thực hiện thao tác trên các màn hình để kiểm tra chức năng.

Nếu chạy dự án trên máy tính:

```bash
npm install
npx expo start
```

## 12. Kết quả đạt được

Sau khi hoàn thành bài tập, ứng dụng đã xây dựng được các màn hình chính của quy trình đặt lịch dịch vụ.

Các nội dung đã thực hiện:

- Xây dựng giao diện trang chủ và danh sách dịch vụ.
- Tách các thành phần giao diện thành component riêng.
- Điều hướng giữa các màn hình bằng Stack Navigation.
- Truyền dữ liệu dịch vụ và thông tin đặt lịch giữa các màn hình.
- Sử dụng useState để quản lý dữ liệu nhập vào.
- Sử dụng TextInput và Pressable để tạo tương tác.
- Kiểm tra thông tin trước khi xác nhận lịch đặt.
- Hiển thị thông tin đặt lịch sau khi hoàn tất.

Qua bài tập, em hiểu rõ hơn cách tổ chức một ứng dụng React Native nhiều màn hình, cách sử dụng props, state và cách chia giao diện thành các component có thể tái sử dụng.

## 13. Hạn chế và hướng phát triển

Ứng dụng hiện tại chủ yếu phục vụ mục đích thực hành và mô phỏng quy trình đặt lịch.

Một số chức năng có thể phát triển thêm:

- Kết nối cơ sở dữ liệu để lưu thông tin đặt lịch.
- Quản lý lịch chụp và tránh trùng khung giờ.
- Thêm chức năng đăng nhập và quản lý tài khoản.
- Thêm trang quản lý dịch vụ dành cho nhân viên.
- Tích hợp thông báo xác nhận lịch đặt.
- Tích hợp thanh toán trực tuyến.

## 14. Link GitHub nộp bài

**GitHub**

[Truy cập repository](https://github.com/datvokh79/React-Native)

---

**Sinh viên thực hiện:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Bài tập:** React Native – Bài tập 07  
**Tên ứng dụng:** BookingApp – NhaTrang Studio