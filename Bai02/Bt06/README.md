# CAMPUS 24 – Ứng dụng quản lý thời khóa biểu cá nhân

## 1. Giới thiệu

CAMPUS 24 là ứng dụng quản lý thời khóa biểu cá nhân được xây dựng bằng React Native và JavaScript. Ứng dụng giúp sinh viên theo dõi lịch học trong tuần, xem thông tin từng môn học và kiểm tra những ngày không có lịch học.

Trong quá trình thực hiện, em lựa chọn phong cách giao diện hiện đại, đơn giản, phù hợp với ứng dụng dành cho sinh viên. Giao diện sử dụng tông màu xanh đậm kết hợp với nền sáng, các thẻ lịch học được thiết kế riêng để thông tin dễ nhìn và không bị rối.

**Thông tin**

- Họ và tên: Võ Tiến Đạt
- Lớp: CĐ-CNTT18B
- Mã sinh viên: CDCNTT18B09
- Tên ứng dụng: ScheduleApp
- Tên giao diện: CAMPUS 24
- Link chạy thử: https://snack.expo.dev/@tiendatkh79/scheduleapp

## 2. Công nghệ sử dụng

Trong bài tập này, em sử dụng các công nghệ và thành phần sau:

| Công nghệ | Mục đích sử dụng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng di động |
| JavaScript | Xử lý dữ liệu và chức năng ứng dụng |
| Expo Snack | Viết code, chạy thử và xem kết quả |
| StyleSheet | Thiết lập màu sắc, kích thước và bố cục |
| useState | Lưu trữ ngày đang được chọn |
| ScrollView | Cho phép cuộn nội dung |
| TouchableOpacity | Tạo các nút có thể nhấn |
| View và Text | Xây dựng các thành phần giao diện |

## 3. Cấu trúc thư mục

Để thuận tiện cho việc quản lý và chỉnh sửa, em chia chương trình thành các thư mục riêng thay vì viết toàn bộ code trong một file.

```text
Bt06/
│
├── App.js
│
├── components/
│   ├── Header.js
│   ├── WeekNavigator.js
│   ├── DailyOverview.js
│   ├── ScheduleCard.js
│   └── EmptyState.js
│
├── data/
│   └── lichHoc.js
│
├── styles/
│   └── colors.js
│
├── screenshots/
│
└── README.md
```

### Giải thích các thư mục và file

**App.js**

Đây là file chính của ứng dụng, có nhiệm vụ kết nối các component và điều khiển hoạt động chung.

Trong file này, em sử dụng `useState` để lưu ngày đang được chọn. Khi người dùng chọn một ngày khác, giá trị ngày được cập nhật và danh sách lịch học cũng thay đổi theo.

Một số xử lý chính:

- Khởi tạo ngày được chọn ban đầu.
- Lọc danh sách lịch học theo ngày.
- Sắp xếp lịch học theo thời gian bắt đầu.
- Hiển thị thông tin tổng quan trong ngày.
- Kiểm tra ngày có lịch học hay không để hiển thị giao diện phù hợp.

**components/**

Thư mục chứa các thành phần giao diện được tách riêng. Mỗi file đảm nhận một nhiệm vụ cụ thể, giúp code dễ đọc và dễ chỉnh sửa.

**data/lichHoc.js**

File chứa dữ liệu thời khóa biểu mẫu. Mỗi lịch học được lưu dưới dạng một object gồm các thông tin:

- `id`: Mã định danh của lịch học.
- `ngay`: Ngày học trong tuần.
- `monHoc`: Tên môn học.
- `phong`: Phòng học.
- `batDau`: Thời gian bắt đầu.
- `ketThuc`: Thời gian kết thúc.
- `giangVien`: Tên giảng viên.
- `mau`: Màu sắc đại diện cho môn học.

Việc tách dữ liệu ra khỏi giao diện giúp dễ dàng thêm, sửa hoặc xóa lịch học mà không cần thay đổi cấu trúc các component.

**styles/colors.js**

File lưu trữ bảng màu được sử dụng trong ứng dụng. Thay vì khai báo màu sắc nhiều lần ở từng component, em tập trung các màu vào một nơi để dễ quản lý và giữ giao diện đồng nhất.

**screenshots/**

Thư mục lưu ảnh chụp màn hình giao diện và quá trình thực hiện bài tập.

## 4. Giải thích các component

### 4.1. Header.js – Phần đầu ứng dụng

Component `Header` đảm nhiệm phần tiêu đề phía trên cùng của ứng dụng.

Các thông tin được hiển thị gồm:

- Tên ứng dụng CAMPUS 24.
- Dòng mô tả ngắn.
- Lời chào người sử dụng.
- Tên sinh viên Võ Tiến Đạt.
- Ngày hiện tại.

Phần ngày tháng được lấy từ đối tượng `Date` của JavaScript và định dạng bằng `toLocaleDateString('vi-VN')`.

Việc tách Header thành một component riêng giúp phần đầu ứng dụng không bị lẫn với những thành phần quản lý lịch học.

### 4.2. WeekNavigator.js – Thanh chọn ngày trong tuần

Component này hiển thị 7 ngày trong tuần theo chiều ngang, từ thứ Hai đến Chủ nhật.

Các nút ngày được tạo bằng `TouchableOpacity`. Khi người dùng nhấn vào một ngày, hàm `onChonNgay` được gọi để gửi ngày vừa chọn về component cha.

Component nhận các thuộc tính:

- `ngayDangChon`: Ngày hiện đang được chọn.
- `onChonNgay`: Hàm xử lý khi nhấn chọn ngày.
- `lichHoc`: Danh sách lịch học để kiểm tra ngày nào có tiết học.

Ngày đang chọn được làm nổi bật bằng màu xanh. Những ngày có lịch học sẽ có dấu chấm nhỏ để người dùng dễ nhận biết.

### 4.3. DailyOverview.js – Thông tin tổng quan trong ngày

Component này hiển thị thông tin tổng quan của ngày đang chọn.

Các thông tin chính gồm:

- Tên ngày trong tuần.
- Tổng số lịch học.
- Tổng thời lượng học trong ngày.

Số lượng lịch học được xác định từ danh sách lịch đã lọc. Thời lượng học được tính bằng cách lấy thời gian kết thúc trừ thời gian bắt đầu của từng môn, sau đó cộng lại.

Nhờ vậy, khi người dùng chuyển sang ngày khác, thông tin tổng quan cũng thay đổi theo.

### 4.4. ScheduleCard.js – Thẻ thông tin môn học

Đây là component dùng để hiển thị từng lịch học.

Mỗi thẻ bao gồm:

- Tên môn học.
- Thời gian bắt đầu và kết thúc.
- Phòng học.
- Tên giảng viên.

Mỗi môn học có màu sắc riêng thông qua thuộc tính `mau` trong dữ liệu. Màu này được sử dụng để tạo điểm nhấn trên thẻ lịch học, giúp phân biệt các môn với nhau.

Việc tạo component riêng cho từng thẻ giúp có thể sử dụng lại nhiều lần khi danh sách lịch học có nhiều môn.

### 4.5. EmptyState.js – Giao diện ngày không có lịch học

Component `EmptyState` được sử dụng khi ngày đang chọn không có môn học nào.

Thay vì để màn hình trống, ứng dụng hiển thị thông báo rằng ngày này không có lịch học, kèm biểu tượng minh họa.

Điều này giúp người dùng hiểu rõ trạng thái hiện tại của ứng dụng.

## 5. Cách chương trình hoạt động

Ứng dụng hoạt động dựa trên việc lựa chọn ngày và lọc dữ liệu thời khóa biểu tương ứng.

**Bước 1: Khởi tạo dữ liệu**

Khi ứng dụng chạy, chương trình lấy danh sách lịch học từ file `data/lichHoc.js`.

Dữ liệu được chuẩn bị sẵn dưới dạng các object JavaScript, mỗi object đại diện cho một buổi học.

**Bước 2: Khởi tạo ngày được chọn**

Trong `App.js`, em sử dụng `useState` để lưu ngày đang được chọn.

Ngày ban đầu được thiết lập là thứ Hai:

```js
const [ngayDangChon, setNgayDangChon] = useState(1);
```

Trong đó:
- `ngayDangChon` là giá trị ngày hiện tại.
- `setNgayDangChon` là hàm dùng để thay đổi ngày được chọn.
- Giá trị `1` đại diện cho thứ Hai.

**Bước 3: Lọc lịch học**

Chương trình sử dụng phương thức `filter()` để lấy những lịch học có ngày trùng với ngày người dùng đang chọn.

Ví dụ:

```js
const danhSachLich = lichHoc
  .filter(item => item.ngay === ngayDangChon)
  .sort((a, b) => a.batDau.localeCompare(b.batDau));
```

Giải thích:

- `filter()` lọc ra các môn học thuộc ngày đang chọn.
- `item.ngay === ngayDangChon` dùng để so sánh ngày của từng lịch học.
- `sort()` sắp xếp lịch học theo thời gian bắt đầu.
- `localeCompare()` hỗ trợ so sánh chuỗi thời gian theo thứ tự.

**Bước 4: Hiển thị kết quả**

Sau khi lọc dữ liệu, chương trình kiểm tra danh sách lịch học.

Nếu có dữ liệu, ứng dụng hiển thị từng môn học bằng component `ScheduleCard`.

Nếu danh sách rỗng, ứng dụng hiển thị component `EmptyState`.

**Bước 5: Cập nhật khi chọn ngày khác**

Khi người dùng nhấn vào một ngày trên `WeekNavigator`, hàm `setNgayDangChon` cập nhật giá trị ngày.

Do React Native cập nhật giao diện khi state thay đổi, chương trình sẽ tự động lọc lại dữ liệu và hiển thị lịch học tương ứng.

Nhờ cách xử lý này, ứng dụng không cần tạo riêng một màn hình cho từng ngày trong tuần.

## 6. Dữ liệu thời khóa biểu mẫu

Ứng dụng hiện sử dụng dữ liệu minh họa gồm 6 lịch học:

| Thứ | Môn học | Thời gian | Phòng học | Giảng viên |
|---|---|---|---|---|
| Thứ Hai | Java | 07:00 - 09:30 | A203 | Nguyễn Văn An |
| Thứ Hai | Cơ sở dữ liệu | 13:00 - 15:30 | B105 | Trần Thị Mai |
| Thứ Ba | Thiết kế Web | 07:30 - 10:00 | C201 | Lê Minh Tuấn |
| Thứ Tư | Phân tích thiết kế hệ thống | 13:00 - 15:30 | A302 | Phạm Thị Hương |
| Thứ Năm | Java | 07:00 - 09:30 | C202 | Nguyễn Văn An |
| Thứ Sáu | Tiếng Anh chuyên ngành | 09:00 - 11:30 | B204 | Võ Thị Lan |

Thứ Bảy và Chủ nhật hiện không có lịch học để kiểm tra chức năng thông báo ngày trống.

Đây là dữ liệu mẫu phục vụ việc xây dựng và kiểm tra giao diện, chưa kết nối với cơ sở dữ liệu bên ngoài.

## 7. Giao diện và màu sắc

Ứng dụng sử dụng phong cách CAMPUS 24 với bố cục hướng đến sự đơn giản và dễ sử dụng.

Một số màu sắc chính:

| Màu sắc | Mã màu | Mục đích |
|---|---|---|
| Xanh đậm | `#172B4D` | Phần đầu ứng dụng |
| Xanh chủ đạo | `#2457D6` | Nút chọn ngày và điểm nhấn |
| Vàng | `#FFC857` | Màu nhấn phụ |
| Nền sáng | `#F4F6FA` | Nền tổng thể |
| Trắng | `#FFFFFF` | Nền các thẻ thông tin |

Các môn học có màu riêng để dễ phân biệt. Những thành phần được thiết kế theo dạng thẻ giúp thông tin có khoảng cách rõ ràng và dễ quan sát trên màn hình điện thoại.

## 8. Kết quả thực hiện

Sau khi hoàn thành, ứng dụng có các chức năng chính:

1. Hiển thị tên ứng dụng và thông tin sinh viên.
2. Hiển thị đầy đủ 7 ngày trong tuần theo chiều ngang.
3. Hiển thị danh sách môn học theo từng ngày.
4. Mỗi lịch học có tên môn, phòng học, thời gian và giảng viên.
5. Sử dụng màu sắc để phân biệt các môn học.
6. Cho phép chọn ngày và cập nhật danh sách lịch học tương ứng.
7. Hiển thị thông báo khi ngày được chọn không có lịch học.
8. Hiển thị số lượng môn và tổng thời lượng học trong ngày.

## 9. Hình ảnh minh họa

### 9.1. Giao diện chính

![Giao diện chính](screenshots/01-giao-dien-chinh.png)

### 9.2. Chức năng chọn ngày

![Chọn ngày](screenshots/02-chon-ngay.png)

### 9.3. Danh sách lịch học

![Danh sách lịch học](screenshots/03-lich-hoc.png)

### 9.4. Ngày không có lịch học

![Ngày trống](screenshots/04-ngay-trong.png)

### 9.5. Cấu trúc các component

![Cấu trúc component](screenshots/05-components.png)

### 9.6. Mã nguồn chương trình

![Mã nguồn](screenshots/06-ma-nguon.png)

## 10. Liên kết ứng dụng

- Nền tảng thực hiện: Expo Snack
- Tên ứng dụng khi nộp: ScheduleApp
- Link chạy thử: https://snack.expo.dev/@tiendatkh79/scheduleapp
- Link mã nguồn GitHub: https://github.com/datvokh79/React-Native

## 11. Kết luận

Thông qua bài tập này, em đã thực hành xây dựng giao diện ứng dụng bằng React Native, biết cách chia chương trình thành các component riêng và tổ chức dữ liệu trong các file độc lập.

Ngoài việc xây dựng giao diện, em còn sử dụng `useState` để quản lý trạng thái, `filter()` để lọc dữ liệu và xử lý sự kiện khi người dùng chọn ngày.

Qua quá trình thực hiện, em hiểu rõ hơn cách các component phối hợp với nhau để tạo thành một ứng dụng hoàn chỉnh. Đây cũng là cơ sở để em tiếp tục tìm hiểu những chức năng nâng cao hơn như thêm, sửa, xóa lịch học và lưu dữ liệu người dùng.
