# BÀI TẬP 05 – ANIMATE APP

## 1. Thông tin bài tập

- **Tên ứng dụng:** AnimateApp
- **Chủ đề:** Theo dõi tiến độ học tập
- **Công nghệ:** React Native
- **Môi trường thực hiện:** Expo Snack
- **Ngôn ngữ lập trình:** JavaScript

**Link ứng dụng Expo:**  
https://snack.expo.dev/@tiendatkh79/animateapp

## 2. Giới thiệu ứng dụng

AnimateApp là ứng dụng mô phỏng quá trình hoàn thành nhiệm vụ học tập thông qua hệ thống cấp độ và điểm kinh nghiệm (XP).

Ứng dụng được thiết kế theo phong cách Premium Gaming, sử dụng tông nền tối kết hợp màu vàng và tím. Giao diện lấy cảm hứng từ trò chơi nhập vai, trong đó người dùng được thể hiện như một nhân vật đang tích lũy kinh nghiệm và nâng cấp cấp độ.

Ứng dụng có một nhiệm vụ mẫu là **CHINH PHỤC REACT NATIVE**. Người dùng có thể bắt đầu nhiệm vụ, theo dõi tiến độ và hoàn thành nhiệm vụ để nhận điểm kinh nghiệm.

Điểm đáng chú ý của bài tập là sử dụng `Animated` có sẵn trong React Native để tạo hiệu ứng chuyển động cho các thành phần giao diện.

## 3. Giao diện và chức năng chính

### 3.1. Giao diện ban đầu

Khi mở ứng dụng, màn hình hiển thị:

- Tên ứng dụng LEVEL UP.
- Thông tin nhân vật TIẾN ĐẠT.
- Huy hiệu cấp độ LV.01.
- Thanh kinh nghiệm XP.
- Thông tin nhiệm vụ học tập.
- Nút bắt đầu nhiệm vụ.
- Phần thưởng khi hoàn thành.

**Hình ảnh minh họa:**

![Giao diện ban đầu](screenshots/01-giao-dien-ban-dau.png)

### 3.2. Bắt đầu nhiệm vụ

Khi nhấn nút bắt đầu:

- Trạng thái nhiệm vụ chuyển sang đang thực hiện.
- Tiến độ nhiệm vụ tăng lên 50%.
- Nội dung nút được thay đổi.
- Thẻ nhiệm vụ có hiệu ứng phóng to nhẹ.

**Hình ảnh minh họa:**

![Đang thực hiện nhiệm vụ](screenshots/02-dang-thuc-hien.png)

### 3.3. Hoàn thành nhiệm vụ

Khi nhấn nút hoàn thành:

- Tiến độ nhiệm vụ đạt 100%.
- Người dùng nhận được 100 XP.
- Điểm kinh nghiệm được cập nhật.
- Nhân vật tăng từ cấp 01 lên cấp 02.
- Huy hiệu cấp độ có hiệu ứng phóng to.
- Thông báo hoàn thành nhiệm vụ xuất hiện bằng hiệu ứng chuyển động.

**Hình ảnh minh họa:**

![Hoàn thành nhiệm vụ](screenshots/03-hoan-thanh-nhiem-vu.png)

*Lưu ý: Đây là ứng dụng mô phỏng thao tác bắt đầu và hoàn thành nhiệm vụ bằng nút bấm, không phải bộ đếm thời gian học tập thực tế 30 phút.*

## 4. Cấu trúc thư mục và các thành phần

Các tập tin được chia thành những thư mục riêng để dễ quản lý và chỉnh sửa.

```text
Bt05/
│
├── App.js
│
├── components/
│   ├── ProgressCard.js
│   ├── ActionButton.js
│   └── AnimatedMessage.js
│
├── data/
│   └── nhiemVu.js
│
├── styles/
│   └── mauSac.js
│
├── screenshots/
│   ├── 01-giao-dien-ban-dau.png
│   ├── 02-dang-thuc-hien.png
│   ├── 03-hoan-thanh-nhiem-vu.png
│   ├── 04-progress-card.png
│   ├── 05-action-button.png
│   └── 06-animated-message.png
│
└── README.md
```

### 4.1. Tập tin App.js

Đây là tập tin chính của ứng dụng, chịu trách nhiệm kết nối các component và quản lý trạng thái hoạt động.

Các phần code quan trọng:

| Nội dung | Vị trí cần tìm trong code | Chức năng |
|---|---|---|
| Khởi tạo trạng thái | Các lệnh `useState` | Lưu cấp độ, XP và trạng thái nhiệm vụ |
| Bắt đầu nhiệm vụ | Hàm xử lý bắt đầu | Chuyển nhiệm vụ sang trạng thái đang thực hiện |
| Hoàn thành nhiệm vụ | Hàm xử lý hoàn thành | Cộng XP, cập nhật tiến độ và cấp độ |
| Hiển thị giao diện | Hàm `App` và phần `return` | Kết hợp các component thành màn hình chính |

**Giải thích:**

`useState` được sử dụng để lưu dữ liệu thay đổi trong quá trình sử dụng ứng dụng. Khi người dùng nhấn nút, các giá trị trạng thái được cập nhật và React Native sẽ hiển thị lại giao diện tương ứng.

Hàm xử lý bắt đầu nhiệm vụ thay đổi trạng thái từ sẵn sàng sang đang thực hiện, đồng thời cập nhật tiến độ.

Hàm xử lý hoàn thành nhiệm vụ cộng thêm 100 XP. Khi tổng XP đạt ngưỡng 500, cấp độ nhân vật được tăng lên và phần XP còn dư được giữ lại.

### 4.2. Component ProgressCard

**Tập tin:** `components/ProgressCard.js`

Component này hiển thị thông tin nhân vật và tiến độ kinh nghiệm.

Các thành phần bên trong:

- Ảnh đại diện nhân vật dạng biểu tượng.
- Tên nhân vật và thông tin cá nhân.
- Huy hiệu cấp độ.
- Thanh tiến trình XP.
- Trạng thái nhiệm vụ.

**Code cần chú ý:**

- Hàm `ProgressCard`: nhận dữ liệu từ component cha thông qua `props`.
- `Animated.Value`: tạo giá trị phục vụ hiệu ứng chuyển động.
- `Animated.timing`: điều khiển hiệu ứng thay đổi thanh kinh nghiệm.
- `Animated.spring`: tạo hiệu ứng bật nhẹ cho huy hiệu cấp độ.

**Hình ảnh component:**

![ProgressCard](screenshots/04-progress-card.png)

### 4.3. Component ActionButton

**Tập tin:** `components/ActionButton.js`

Component này tạo nút thao tác bắt đầu hoặc hoàn thành nhiệm vụ.

Các thuộc tính chính:

| Thuộc tính | Chức năng |
|---|---|
| `title` | Nội dung hiển thị trên nút |
| `onPress` | Hàm được gọi khi nhấn nút |
| `disabled` | Xác định nút có được phép thao tác hay không |

**Code cần chú ý:**

- `Animated.Value`: lưu giá trị tỷ lệ phóng to, thu nhỏ.
- `Animated.spring`: tạo hiệu ứng nhấn nút.
- `TouchableOpacity`: nhận thao tác nhấn từ người dùng.

Component được thiết kế riêng để có thể sử dụng lại và thay đổi nội dung nút theo trạng thái nhiệm vụ.

**Hình ảnh component:**

![ActionButton](screenshots/05-action-button.png)

### 4.4. Component AnimatedMessage

**Tập tin:** `components/AnimatedMessage.js`

Component này hiển thị thông báo sau khi người dùng hoàn thành nhiệm vụ.

Nội dung thông báo gồm:

- NHIỆM VỤ HOÀN THÀNH.
- Phần thưởng +100 XP.
- Thông báo thăng cấp.
- Cấp độ mới của nhân vật.

**Code cần chú ý:**

- `visible`: xác định thông báo có được hiển thị hay không.
- `Animated.Value`: lưu các giá trị phục vụ hiệu ứng.
- `Animated.parallel`: kết hợp nhiều hiệu ứng chạy cùng lúc.
- `Animated.timing`: tạo hiệu ứng mờ dần và di chuyển.
- `Animated.spring`: tạo hiệu ứng phóng to.

Khi nhiệm vụ hoàn thành, thông báo được hiển thị với hiệu ứng xuất hiện từ phía dưới, kết hợp thay đổi độ trong suốt và kích thước.

**Hình ảnh component:**

![AnimatedMessage](screenshots/06-animated-message.png)

### 4.5. Tập tin nhiemVu.js

**Tập tin:** `data/nhiemVu.js`

Tập tin này lưu dữ liệu của nhiệm vụ mẫu, bao gồm:

- Mã nhiệm vụ.
- Tiêu đề nhiệm vụ.
- Mô tả nhiệm vụ.
- Điểm kinh nghiệm nhận được.
- Tổng tiến độ cần đạt.

Việc tách dữ liệu ra khỏi giao diện giúp dễ dàng thay đổi nội dung nhiệm vụ mà không cần chỉnh sửa trực tiếp các component.

### 4.6. Tập tin mauSac.js

**Tập tin:** `styles/mauSac.js`

Tập tin này lưu bảng màu sử dụng trong ứng dụng.

Một số màu chính:

| Màu sắc | Mã màu | Vị trí sử dụng |
|---|---|---|
| Nền chính | `#0B0B10` | Nền ứng dụng |
| Nền thẻ | `#171720` | Các thẻ nội dung |
| Vàng | `#D6B36A` | Huy hiệu và điểm XP |
| Vàng sáng | `#F3D58A` | Điểm nhấn |
| Tím | `#9B78E8` | Chi tiết giao diện |
| Trắng | `#F5F3F8` | Nội dung chính |
| Xanh | `#54D6A0` | Trạng thái hoàn thành |

Tách bảng màu thành một tập tin riêng giúp giao diện đồng nhất và thuận tiện khi muốn thay đổi phong cách thiết kế.

## 5. Các hiệu ứng Animation được sử dụng

Trong bài tập, ứng dụng sử dụng thư viện `Animated` có sẵn trong React Native, không cần cài thêm thư viện tạo hiệu ứng bên ngoài.

| Hiệu ứng | Thành phần | Mục đích |
|---|---|---|
| `Animated.timing` | ProgressCard | Thay đổi thanh XP |
| `Animated.spring` | ProgressCard | Huy hiệu cấp độ bật lên |
| `Animated.spring` | ActionButton | Tạo cảm giác nhấn nút |
| `Animated.parallel` | AnimatedMessage | Kết hợp nhiều hiệu ứng |
| `Animated.timing` | AnimatedMessage | Hiệu ứng xuất hiện và di chuyển |

Các hiệu ứng giúp giao diện sinh động hơn, đồng thời thể hiện rõ sự thay đổi trạng thái khi người dùng thao tác.

## 6. Hướng dẫn chụp ảnh minh chứng

Ảnh minh chứng được chụp trực tiếp từ màn hình ứng dụng đang chạy trên Expo Snack.

### Ảnh 01 – Giao diện ban đầu

**Cách thực hiện:**

1. Mở ứng dụng AnimateApp trên Expo Snack.
2. Chạy ứng dụng.
3. Chụp toàn bộ màn hình ứng dụng khi vừa khởi động.
4. Đảm bảo nhìn rõ thông tin nhân vật, XP, nhiệm vụ và nút bắt đầu.

**Tên ảnh:** `01-giao-dien-ban-dau.png`

### Ảnh 02 – Đang thực hiện nhiệm vụ

**Cách thực hiện:**

1. Từ giao diện ban đầu, nhấn nút bắt đầu.
2. Chờ hiệu ứng hoàn tất.
3. Chụp màn hình khi tiến độ đạt 50%.
4. Đảm bảo nhìn rõ trạng thái đang thực hiện nhiệm vụ.

**Tên ảnh:** `02-dang-thuc-hien.png`

### Ảnh 03 – Hoàn thành nhiệm vụ

**Cách thực hiện:**

1. Khi nhiệm vụ đang thực hiện, nhấn nút hoàn thành.
2. Chờ hiệu ứng thông báo xuất hiện.
3. Chụp màn hình khi thông báo hoàn thành đang hiển thị.
4. Đảm bảo nhìn rõ phần thưởng XP và cấp độ mới.

**Tên ảnh:** `03-hoan-thanh-nhiem-vu.png`

### Ảnh 04 – Component ProgressCard

**Cách thực hiện:**

1. Mở tập tin `components/ProgressCard.js` trong trình soạn thảo code.
2. Chụp phần code khai báo component và các hiệu ứng Animation.
3. Có thể chụp thêm giao diện thẻ nhân vật đang hiển thị trên ứng dụng.

**Tên ảnh:** `04-progress-card.png`

### Ảnh 05 – Component ActionButton

**Cách thực hiện:**

1. Mở tập tin `components/ActionButton.js`.
2. Chụp phần code tạo nút và xử lý hiệu ứng khi nhấn.
3. Chụp thêm nút trên giao diện ứng dụng nếu cần.

**Tên ảnh:** `05-action-button.png`

### Ảnh 06 – Component AnimatedMessage

**Cách thực hiện:**

1. Mở tập tin `components/AnimatedMessage.js`.
2. Chụp phần code xử lý hiển thị thông báo và các hiệu ứng.
3. Chụp thêm thông báo hoàn thành nhiệm vụ trên giao diện ứng dụng.

**Tên ảnh:** `06-animated-message.png`

**Lưu ý khi chụp ảnh:**

- Ảnh giao diện nên chụp trực tiếp từ màn hình chạy ứng dụng, không dùng ảnh thiết kế minh họa.
- Ảnh code cần hiển thị rõ tên tập tin và đoạn code liên quan.
- Không cắt mất tên component hoặc phần lệnh quan trọng.
- Có thể sử dụng Snipping Tool trên Windows hoặc phím `Windows + Shift + S`.
- Lưu tất cả ảnh vào thư mục `screenshots` trong `Bt05`.

## 7. Kết quả thực hiện

Sau khi hoàn thành, ứng dụng AnimateApp đáp ứng các yêu cầu chính của bài tập:

- Xây dựng giao diện theo dõi tiến độ học tập.
- Có thẻ hiển thị tiến độ.
- Có nút bắt đầu và hoàn thành nhiệm vụ.
- Có thông báo khi hoàn thành.
- Sử dụng Animation để tạo hiệu ứng chuyển động.
- Tách giao diện thành ba component chính: `ProgressCard`, `ActionButton` và `AnimatedMessage`.

Qua bài tập này, em thực hành cách chia component trong React Native, truyền dữ liệu qua props, quản lý trạng thái bằng `useState` và sử dụng `Animated` để tạo hiệu ứng cho giao diện.

---

**Sinh viên thực hiện:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Mã sinh viên:** CDCNTT18B09  
**Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang