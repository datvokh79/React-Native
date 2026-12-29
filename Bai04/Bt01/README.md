# BÀI THỰC HÀNH 04 – BÀI 01
# ỨNG DỤNG CÀI ĐẶT CÁ NHÂN SETTINGSAPP

## 1. Thông tin bài thực hành

- **Tên ứng dụng:** SettingsApp
- **Tên giao diện:** NEXORA
- **Môn học:** Lập trình ứng dụng
- **Ngôn ngữ sử dụng:** JavaScript
- **Framework:** React Native – Expo
- **Thư viện giao diện:** React Native Paper
- **Lưu trữ dữ liệu:** AsyncStorage

### Liên kết bài nộp

- **Expo Snack:** [SettingsApp](https://snack.expo.dev/@tiendatkh79/settingsapp)
- **GitHub:** [Bt01](https://github.com/datvokh79/React-Native/tree/main/Bai04/Bt01)

---

## 2. Giới thiệu ứng dụng

SettingsApp là ứng dụng di động được xây dựng bằng React Native và Expo, với mục đích thực hành cách thiết kế giao diện cài đặt cá nhân và xử lý dữ liệu trong ứng dụng.

Ứng dụng được thiết kế với tên giao diện **NEXORA**, sử dụng phong cách hiện đại, bố cục rõ ràng và tông màu tối làm giao diện mặc định.

Thay vì chỉ xây dựng một màn hình cài đặt đơn giản, em chia giao diện thành nhiều component riêng biệt. Mỗi component đảm nhận một nhiệm vụ cụ thể, giúp code dễ đọc, dễ chỉnh sửa và thuận tiện khi phát triển thêm chức năng.

Ứng dụng cho phép người dùng thay đổi thông tin cá nhân, tùy chỉnh giao diện, lựa chọn ngôn ngữ, điều chỉnh kích thước chữ và bật/tắt tùy chọn thông báo. Các thay đổi có thể được lưu lại để sử dụng trong những lần mở ứng dụng tiếp theo.

## 3. Các chức năng chính

### 3.1. Quản lý thông tin cá nhân

Người dùng có thể:
- Xem và chỉnh sửa họ tên.
- Nhập địa chỉ email.
- Xem thông tin cá nhân ngay trên giao diện.
- Cập nhật thông tin trước khi lưu.

Thông tin được quản lý thông qua component `TheThongTin.js`.

### 3.2. Thay đổi giao diện sáng và tối

Ứng dụng hỗ trợ hai chế độ:

- **Dark Mode:** Giao diện tối, phù hợp khi sử dụng trong điều kiện ánh sáng yếu.
- **Light Mode:** Giao diện sáng, nền sáng và chữ tối.

Khi người dùng chọn chế độ khác, màu nền, màu chữ, màu thẻ và các thành phần giao diện sẽ được cập nhật theo bảng màu tương ứng.

Việc quản lý màu sắc được thực hiện trong `utils/mauSac.js`.

### 3.3. Thay đổi ngôn ngữ

Ứng dụng hỗ trợ hai ngôn ngữ:
- Tiếng Việt.
- English.

Khi thay đổi ngôn ngữ, các nội dung hiển thị như tiêu đề, mô tả, tên chức năng, nút bấm và thông báo sẽ được cập nhật tương ứng.

Các nội dung dịch được tập trung trong `utils/ngonNgu.js`, giúp dễ dàng chỉnh sửa hoặc bổ sung ngôn ngữ mới.

### 3.4. Điều chỉnh kích thước chữ

Người dùng có thể lựa chọn ba mức kích thước:

- Small – Nhỏ.
- Medium – Trung bình.
- Large – Lớn.

Khi thay đổi kích thước chữ, các thành phần được thiết kế để sử dụng giá trị font tương ứng, bao gồm tiêu đề, nội dung, nhãn chức năng, nút thao tác và hộp thoại xác nhận.

Các giá trị kích thước được định nghĩa trong `utils/mauSac.js`, sau đó truyền xuống các component thông qua props.

### 3.5. Bật và tắt thông báo

Ứng dụng sử dụng component `Switch` để người dùng bật hoặc tắt tùy chọn thông báo.

Trạng thái được lưu trong thuộc tính `notifications`.

Lưu ý: Đây là chức năng lưu tùy chọn thông báo trong ứng dụng, chưa triển khai hệ thống gửi thông báo đẩy (Push Notification).

### 3.6. Lưu cài đặt

Khi người dùng thay đổi thông tin hoặc tùy chọn, ứng dụng sẽ nhận biết trạng thái đã chỉnh sửa.

- Nếu có thay đổi chưa lưu, giao diện hiển thị trạng thái chưa lưu.
- Khi nhấn nút **Lưu**, dữ liệu được ghi vào AsyncStorage.
- Sau khi lưu thành công, trạng thái được cập nhật và ứng dụng hiển thị thông báo.

### 3.7. Khôi phục cài đặt mặc định

Khi nhấn nút **Khôi phục**, ứng dụng hiển thị hộp thoại xác nhận.

Nếu người dùng đồng ý:
- Dữ liệu cài đặt đã lưu sẽ được xóa khỏi AsyncStorage.
- Các giá trị mặc định được khôi phục.
- Giao diện cập nhật lại theo cấu hình ban đầu.

Nếu chọn Hủy, ứng dụng giữ nguyên các cài đặt hiện tại.

---

## 4. Cấu trúc thư mục và các tập tin

Cấu trúc dự án được chia thành các thư mục để dễ quản lý:

```text
SettingsApp/
│
├── App.js
│
├── components/
│   ├── TheThongTin.js
│   ├── TheGiaoDien.js
│   ├── MucCaiDat.js
│   └── ChuyenDoi.js
│
├── hooks/
│   └── useCaiDat.js
│
├── utils/
│   ├── macDinh.js
│   ├── mauSac.js
│   └── ngonNgu.js
│
└── README.md
```

### 4.1. Tập tin App.js

Đây là tập tin chính của ứng dụng, có nhiệm vụ kết nối các component và điều khiển hoạt động chung.

Các công việc chính:

- Import các thư viện và component cần sử dụng.
- Gọi custom hook `useCaiDat()` để quản lý trạng thái cài đặt.
- Xác định bảng màu theo giao diện hiện tại.
- Xác định kích thước chữ theo lựa chọn của người dùng.
- Xác định ngôn ngữ hiển thị.
- Hiển thị các component trên màn hình.
- Xử lý sự kiện lưu và khôi phục cài đặt.
- Hiển thị hộp thoại xác nhận và thông báo kết quả.

Ví dụ lấy cấu hình hiện tại:

```javascript
const colors = mauSac[settings.theme] || mauSac.dark;

const font = coChu[settings.fontSize] || coChu.medium;

const t = ngonNgu[settings.language] || ngonNgu.vi;
```

Giải thích:

- `colors`: Lấy bảng màu tương ứng với chế độ sáng hoặc tối.
- `font`: Lấy bộ kích thước chữ theo lựa chọn hiện tại.
- `t`: Lấy nội dung ngôn ngữ tiếng Việt hoặc tiếng Anh.

Ví dụ truyền dữ liệu xuống component:

```jsx
<TheThongTin
  settings={settings}
  updateSetting={updateSetting}
  colors={colors}
  font={font}
  t={t}
/>
```

Cách truyền props này giúp component nhận được dữ liệu cần thiết mà không phải tự quản lý toàn bộ cài đặt của ứng dụng.

### 4.2. components/TheThongTin.js

Component này phụ trách phần thông tin cá nhân.

Các thành phần bao gồm:
- Biểu tượng đại diện người dùng.
- Họ tên.
- Email.
- Các ô nhập liệu.

Component nhận dữ liệu từ `App.js` thông qua props:

```javascript
settings
updateSetting
colors
font
t
```

Trong đó:

- `settings`: Chứa thông tin cá nhân hiện tại.
- `updateSetting`: Hàm cập nhật thông tin.
- `colors`: Bảng màu giao diện.
- `font`: Kích thước chữ.
- `t`: Nội dung theo ngôn ngữ đang chọn.

Ví dụ cập nhật họ tên:

```javascript
onChangeText={(value) =>
  updateSetting('fullName', value)
}
```

Khi người dùng nhập nội dung mới, hàm `updateSetting` sẽ cập nhật thuộc tính `fullName` trong trạng thái cài đặt.

### 4.3. components/TheGiaoDien.js

Component này xử lý việc thay đổi giao diện sáng và tối.

Người dùng có thể lựa chọn:
- Dark Mode.
- Light Mode.

Khi lựa chọn được thay đổi, component gọi hàm `updateSetting` để cập nhật thuộc tính `theme`.

Ví dụ:

```javascript
updateSetting('theme', 'dark');
```

Hoặc:

```javascript
updateSetting('theme', 'light');
```

Sau khi trạng thái thay đổi, `App.js` sẽ lấy bảng màu mới và truyền xuống các component để cập nhật giao diện.

### 4.4. components/MucCaiDat.js

Đây là component quản lý các tùy chọn cá nhân.

Bao gồm hai chức năng chính:

**Thay đổi ngôn ngữ**

```javascript
updateSetting('language', value);
```

Giá trị được cập nhật là `vi` hoặc `en`.

**Thay đổi kích thước chữ**

```javascript
updateSetting('fontSize', value);
```

Giá trị được cập nhật là `small`, `medium` hoặc `large`.

Component cũng có khu vực xem trước để người dùng nhận biết sự thay đổi của kích thước chữ.

### 4.5. components/ChuyenDoi.js

Component này hiển thị tùy chọn bật/tắt thông báo.

Sử dụng `Switch` của React Native Paper để thay đổi trạng thái.

Ví dụ:

```jsx
<Switch
  value={value}
  onValueChange={onValueChange}
/>
```

Khi người dùng bật hoặc tắt công tắc, giá trị mới được truyền về `App.js` và cập nhật vào thuộc tính `notifications`.

### 4.6. hooks/useCaiDat.js

Đây là custom hook dùng để quản lý trạng thái và xử lý dữ liệu cài đặt.

Các chức năng chính:

- Khởi tạo trạng thái cài đặt.
- Đọc dữ liệu đã lưu từ AsyncStorage.
- Cập nhật từng thuộc tính cài đặt.
- Kiểm tra dữ liệu có thay đổi hay chưa.
- Lưu cài đặt.
- Khôi phục cài đặt mặc định.

Một số hàm quan trọng:

**updateSetting**

Dùng để cập nhật một thuộc tính trong đối tượng cài đặt mà không làm mất các thuộc tính còn lại.

**saveSettings**

Chuyển dữ liệu cài đặt thành JSON và lưu vào AsyncStorage.

**resetSettings**

Xóa dữ liệu đã lưu và đưa trạng thái ứng dụng về cấu hình mặc định.

**isDirty**

Kiểm tra trạng thái hiện tại có khác với dữ liệu đã lưu hay không. Nhờ đó ứng dụng biết khi nào cần hiển thị trạng thái chưa lưu và bật nút Lưu.

### 4.7. utils/macDinh.js

Tập tin này chứa các giá trị mặc định của ứng dụng.

Ví dụ:

```javascript
export const STORAGE_KEY = '@nexora_settings';

export const macDinh = {
  fullName: 'Võ Tiến Đạt',
  email: '',
  language: 'vi',
  fontSize: 'medium',
  theme: 'dark',
  notifications: true,
};
```

Giải thích:

- `STORAGE_KEY`: Tên khóa dùng để lưu dữ liệu trong AsyncStorage.
- `fullName`: Họ tên mặc định.
- `email`: Email mặc định.
- `language`: Ngôn ngữ mặc định.
- `fontSize`: Kích thước chữ mặc định.
- `theme`: Giao diện mặc định.
- `notifications`: Trạng thái thông báo mặc định.

### 4.8. utils/mauSac.js

Tập tin chứa cấu hình màu sắc và kích thước chữ.

Ứng dụng sử dụng hai bảng màu:

```javascript
mauSac.dark
mauSac.light
```

Ngoài ra, đối tượng `coChu` lưu các mức kích thước chữ:

```javascript
coChu.small
coChu.medium
coChu.large
```

Việc tập trung các giá trị tại một tập tin giúp dễ dàng thay đổi màu sắc hoặc điều chỉnh kích thước chữ mà không phải sửa từng component.

### 4.9. utils/ngonNgu.js

Tập tin chứa nội dung hiển thị bằng hai ngôn ngữ.

```javascript
ngonNgu.vi
ngonNgu.en
```

Các nội dung như tiêu đề, mô tả, tên chức năng, nút lưu, nút khôi phục và thông báo đều được quản lý tại đây.

Cách tổ chức này giúp hạn chế việc viết trực tiếp nội dung hiển thị ở nhiều nơi trong code.

---

## 5. Cách lưu và khôi phục dữ liệu

Ứng dụng sử dụng thư viện:

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';
```

AsyncStorage cho phép lưu dữ liệu dạng chuỗi trên thiết bị, giúp giữ lại các tùy chọn sau khi đóng và mở lại ứng dụng.

### 5.1. Quá trình lưu dữ liệu

Khi người dùng nhấn nút Lưu:

1. Ứng dụng gọi hàm `saveSettings()`.
2. Đối tượng cài đặt được chuyển thành chuỗi JSON.
3. Dữ liệu được lưu bằng AsyncStorage.
4. Trạng thái đã lưu được cập nhật.
5. Ứng dụng hiển thị thông báo kết quả.

Ví dụ thao tác lưu:

```javascript
await AsyncStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(settings)
);
```

### 5.2. Quá trình đọc dữ liệu

Khi ứng dụng được mở:

1. Hook `useCaiDat` đọc dữ liệu từ AsyncStorage.
2. Nếu dữ liệu tồn tại, ứng dụng chuyển JSON thành đối tượng JavaScript.
3. Nếu chưa có dữ liệu, ứng dụng sử dụng cấu hình mặc định.
4. Các component hiển thị theo trạng thái vừa khôi phục.

Ví dụ:

```javascript
const data = await AsyncStorage.getItem(STORAGE_KEY);

if (data) {
  const savedSettings = JSON.parse(data);
}
```

### 5.3. Quá trình khôi phục mặc định

Khi người dùng xác nhận khôi phục:

```javascript
await AsyncStorage.removeItem(STORAGE_KEY);
```

Sau đó, hook đưa trạng thái cài đặt về các giá trị trong `macDinh.js`.

---

## 6. Hình ảnh giao diện và kết quả thực hiện

Các hình ảnh dưới đây được sử dụng để minh họa giao diện ứng dụng và sự thay đổi của các component trong quá trình sử dụng.

**Lưu ý:** Thay các đường dẫn ảnh mẫu bên dưới bằng ảnh chụp màn hình thực tế trong dự án. Nên lưu ảnh trong thư mục `images` của Bt01.

### 6.1. Giao diện chính

![Giao diện chính NEXORA](./images/giao-dien-chinh.png)

Hình 1. Giao diện chính của ứng dụng SettingsApp với chế độ Dark Mode.

### 6.2. Component thông tin cá nhân

![Thông tin cá nhân](./images/thong-tin-ca-nhan.png)

Hình 2. Component `TheThongTin` hiển thị họ tên và email. Người dùng có thể chỉnh sửa thông tin trực tiếp trên ứng dụng.

### 6.3. Component thay đổi giao diện

![Chế độ sáng tối](./images/giao-dien-sang-toi.png)

Hình 3. Component `TheGiaoDien` cho phép chuyển đổi giữa Dark Mode và Light Mode.

![Giao diện Light Mode](./images/light-mode.png)

Hình 4. Giao diện ứng dụng sau khi chuyển sang chế độ sáng.

### 6.4. Component tùy chọn cá nhân

![Tùy chọn cá nhân](./images/tuy-chon-ca-nhan.png)

Hình 5. Component `MucCaiDat` hiển thị lựa chọn ngôn ngữ và kích thước chữ.

### 6.5. Thay đổi ngôn ngữ

![Ngôn ngữ tiếng Anh](./images/ngon-ngu-english.png)

Hình 6. Giao diện sau khi chuyển đổi từ tiếng Việt sang tiếng Anh.

### 6.6. Thay đổi kích thước chữ

![Kích thước chữ nhỏ](./images/co-chu-nho.png)

Hình 7. Giao diện khi lựa chọn kích thước chữ Small.

![Kích thước chữ lớn](./images/co-chu-lon.png)

Hình 8. Giao diện khi lựa chọn kích thước chữ Large. Các tiêu đề, nội dung, nhãn và nút thao tác được cập nhật theo cấu hình mới.

### 6.7. Component thông báo

![Tùy chọn thông báo](./images/thong-bao.png)

Hình 9. Component `ChuyenDoi` cho phép bật hoặc tắt tùy chọn thông báo.

### 6.8. Chức năng khôi phục

![Xác nhận khôi phục](./images/xac-nhan-khoi-phuc.png)

Hình 10. Hộp thoại xác nhận trước khi đưa ứng dụng về cài đặt mặc định.

### 6.9. Chức năng lưu cài đặt

![Lưu cài đặt](./images/luu-cai-dat.png)

Hình 11. Giao diện hiển thị trạng thái sau khi lưu cài đặt thành công.

---

## 7. Thư viện và công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| React Native | Xây dựng giao diện ứng dụng di động |
| Expo | Chạy thử và phát triển ứng dụng |
| JavaScript | Xử lý logic và dữ liệu |
| React Hooks | Quản lý trạng thái và vòng đời |
| React Native Paper | Các thành phần giao diện như Button, Switch, Dialog, Snackbar |
| AsyncStorage | Lưu và đọc dữ liệu cài đặt |
| Safe Area Context | Xử lý vùng hiển thị an toàn trên thiết bị |

### Các thư viện đã cài đặt

```json
{
  "dependencies": {
    "@react-native-async-storage/async-storage": "2.2.0",
    "expo-status-bar": "~58.0.6",
    "react-native-safe-area-context": "~5.11.1",
    "react-native-paper": "*"
  }
}
```

---

## 8. Kiểm thử ứng dụng

Trong quá trình hoàn thiện, em thực hiện kiểm tra các chức năng sau:

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Chỉnh sửa họ tên | Thông tin được cập nhật |
| 2 | Nhập email | Nội dung được cập nhật |
| 3 | Chuyển Dark Mode | Giao diện chuyển sang tối |
| 4 | Chuyển Light Mode | Giao diện chuyển sang sáng |
| 5 | Chuyển ngôn ngữ | Nội dung thay đổi theo ngôn ngữ |
| 6 | Chọn Small | Chữ hiển thị nhỏ hơn |
| 7 | Chọn Medium | Chữ hiển thị ở mức trung bình |
| 8 | Chọn Large | Chữ hiển thị lớn hơn |
| 9 | Bật/tắt thông báo | Trạng thái công tắc thay đổi |
| 10 | Nhấn Lưu | Dữ liệu được lưu lại |
| 11 | Đóng và mở lại ứng dụng | Cài đặt đã lưu được khôi phục |
| 12 | Khôi phục mặc định | Cài đặt trở về trạng thái ban đầu |
| 13 | Hủy xác nhận khôi phục | Giữ nguyên cài đặt hiện tại |

---

## 9. Cách chạy ứng dụng

### Bước 1: Mở Expo Snack

Truy cập đường dẫn Expo Snack được cung cấp ở phần liên kết bài nộp.

### Bước 2: Kiểm tra cấu trúc tập tin

Đảm bảo các tập tin được sắp xếp đúng theo cấu trúc dự án tại mục 4.

### Bước 3: Kiểm tra thư viện

Đảm bảo các thư viện cần thiết đã được thêm vào phần Dependencies.

### Bước 4: Chạy ứng dụng

Sử dụng trình chạy của Expo Snack để xem giao diện và kiểm tra các chức năng.

### Bước 5: Kiểm tra lưu trữ

Thay đổi một số cài đặt, nhấn Lưu, sau đó mở lại ứng dụng để kiểm tra dữ liệu được khôi phục.

---

## 10. Kết luận

Qua bài thực hành này, em đã tìm hiểu và áp dụng được cách xây dựng giao diện ứng dụng di động bằng React Native và Expo.

Ngoài việc thiết kế giao diện, em còn thực hành cách chia ứng dụng thành nhiều component, truyền dữ liệu thông qua props, quản lý trạng thái bằng React Hooks và lưu dữ liệu bằng AsyncStorage.

Điểm em chú trọng trong bài là tổ chức code thành từng phần riêng biệt để dễ quản lý, đồng thời cho phép giao diện thay đổi linh hoạt theo lựa chọn của người dùng.

Sau khi hoàn thành, ứng dụng SettingsApp đã có các chức năng cài đặt cá nhân cơ bản, hỗ trợ hai chế độ giao diện, hai ngôn ngữ, ba mức kích thước chữ, tùy chọn thông báo, lưu dữ liệu và khôi phục mặc định.

**Bài thực hành giúp em hiểu rõ hơn cách kết hợp giao diện, trạng thái và lưu trữ dữ liệu trong một ứng dụng React Native.**
