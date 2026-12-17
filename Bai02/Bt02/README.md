# BÀI TẬP 2 – THIẾT KẾ TRANG CHỦ ỨNG DỤNG HỌC TẬP

**Tên ứng dụng:** LearningApp  
**Concept thiết kế:** CAMPUS NOTE  
**Sinh viên:** Võ Tiến Đạt  
**Lớp:** CĐ-CNTT18B  
**Mã sinh viên:** CDCNTT18B09  
**Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang  

---

## 1. Giới thiệu bài tập

Trong bài tập này, em thực hiện xây dựng giao diện ứng dụng học tập bằng React Native với tên gọi **LearningApp**.

Ý tưởng của ứng dụng là tạo ra một không gian học tập cá nhân, nơi sinh viên có thể xem nhanh thông tin môn học, theo dõi tiến độ học tập và xem lịch học trong tuần.

Thay vì sử dụng giao diện quản lý thông thường, em chọn concept **CAMPUS NOTE**, lấy cảm hứng từ sổ tay và giấy ghi chú học tập. Giao diện sử dụng nền màu kem, các thẻ nội dung màu giấy, kết hợp với màu nâu, cam đất và xanh rêu.

Ứng dụng được chia thành 4 màn hình chính:

- Tổng quan: Hiển thị lời chào, thông tin sinh viên, thống kê và danh sách môn học.
- Môn học: Hiển thị danh sách các môn cùng tiến độ hoàn thành.
- Lịch học: Hiển thị lịch theo các ngày trong tuần.
- Cá nhân: Hiển thị hồ sơ và thông tin sinh viên.

Mục tiêu của bài tập là thực hành cách chia giao diện thành các component riêng biệt, quản lý dữ liệu và tổ chức mã nguồn để thuận tiện cho việc chỉnh sửa, phát triển sau này.

## 2. Link ứng dụng và mã nguồn

**Ứng dụng Expo Snack:**

[LearningApp – Expo Snack] https://snack.expo.dev/@tiendatkh79/learningapp

**Mã nguồn GitHub:**

[React-Native – Bt02] https://github.com/datvokh79/React-Native/Bai02/Bt02

## 3. Công nghệ sử dụng

Trong quá trình thực hiện, em sử dụng:

| Công nghệ | Mục đích |
|---|---|
| React Native | Xây dựng giao diện ứng dụng di động |
| JavaScript | Xử lý dữ liệu và chức năng |
| React Hooks | Quản lý trạng thái giao diện |
| StyleSheet | Định dạng giao diện |
| Expo Snack | Viết code và chạy thử ứng dụng |

Không sử dụng thư viện giao diện bên ngoài. Các thành phần giao diện được xây dựng bằng những component có sẵn của React Native.

## 4. Ý tưởng và thiết kế giao diện

### 4.1. Concept CAMPUS NOTE

CAMPUS NOTE được xây dựng theo phong cách sổ tay học tập hiện đại. Em muốn giao diện có cảm giác nhẹ nhàng, dễ đọc và không quá giống các mẫu dashboard quản lý thông thường.

Một số đặc điểm thiết kế:

- Nền chính sử dụng màu kem thay vì màu trắng hoàn toàn.
- Các thẻ thông tin sử dụng màu giấy sáng, có đường viền nhẹ.
- Tiêu đề sử dụng chữ đậm để tạo điểm nhấn.
- Màu cam đất dùng cho những nội dung cần chú ý.
- Màu xanh rêu dùng để thể hiện trạng thái hoàn thành.
- Các thẻ có bo góc để giao diện mềm mại hơn.

### 4.2. Bảng màu

| Tên màu | Mã màu | Vị trí sử dụng |
|---|---|---|
| Nền kem | `#F5F0E6` | Nền chính |
| Giấy sáng | `#FFFCF6` | Nền các thẻ |
| Nâu | `#3D3028` | Tiêu đề và nội dung |
| Nâu nhạt | `#92877D` | Nội dung phụ |
| Cam đất | `#C87950` | Điểm nhấn |
| Cam nhạt | `#F2DFD0` | Thẻ phụ |
| Xanh rêu | `#71816A` | Trạng thái hoàn thành |
| Xanh nhạt | `#E6EBDD` | Nền trạng thái |
| Viền | `#E7DED1` | Đường viền thẻ |

### 4.3. Quản lý màu sắc và khoảng cách

File sử dụng: `styles/mauSac.js`

Em tạo một file riêng để lưu các mã màu, khoảng cách và bo góc. Cách làm này giúp những component sử dụng chung một quy chuẩn thiết kế.

Ví dụ:

```javascript
export const MAU = {
  nen: '#F5F0E6',
  giay: '#FFFCF6',
  nau: '#3D3028',
  nauNhat: '#92877D',
  cam: '#C87950',
  camNhat: '#F2DFD0',
  xanhReu: '#71816A',
  xanhNhat: '#E6EBDD',
  vien: '#E7DED1',
  trang: '#FFFFFF',
};
```

Ngoài màu sắc, em tạo thêm hai nhóm giá trị:

```javascript
export const KHOANG_CACH = {
  nho: 6,
  vua: 12,
  lon: 20,
  ratLon: 28,
};

export const BO_GOC = {
  nho: 8,
  vua: 14,
  lon: 22,
  tron: 999,
};
```

Nhờ đó, khi muốn thay đổi khoảng cách hoặc độ bo góc, em có thể chỉnh sửa tại một nơi thay vì phải tìm từng component.

## 5. Cấu trúc thư mục dự án

Dự án được chia thành các thư mục theo nhiệm vụ của từng phần:

```text
Bt02/
│
├── App.js
│
├── components/
│   ├── Header.js
│   ├── StatCard.js
│   ├── CourseCard.js
│   └── BottomMenu.js
│
├── screens/
│   ├── TrangChu.js
│   ├── MonHoc.js
│   ├── LichHoc.js
│   └── CaNhan.js
│
├── data/
│   └── monHoc.js
│
├── styles/
│   └── mauSac.js
│
└── Readme.md
```

**Giải thích cách tổ chức:**

- `App.js`: File chính, quản lý trạng thái tab và điều hướng giữa các màn hình.
- `components/`: Chứa các thành phần giao diện có thể sử dụng lại.
- `screens/`: Chứa nội dung của từng màn hình.
- `data/`: Chứa dữ liệu môn học.
- `styles/`: Chứa màu sắc, khoảng cách và quy chuẩn thiết kế.
- `Readme.md`: Tài liệu giới thiệu và giải thích bài tập.

Việc chia nhỏ như trên giúp mã nguồn dễ theo dõi hơn so với việc viết toàn bộ ứng dụng trong một file duy nhất.

## 6. Giải thích các component

### 6.1. Header.js – Phần đầu trang

**Nhiệm vụ:**

Hiển thị lời chào, tên sinh viên, lớp và biểu tượng đại diện.

**Cách thực hiện:**

Em sử dụng các component `View` và `Text` để chia bố cục thành từng khu vực. Các thông tin được sắp xếp theo hàng ngang bằng `flexDirection: 'row'`.

Ví dụ:

```javascript
<View style={styles.top}>
  <View>
    <Text style={styles.nhan}>KHÔNG GIAN HỌC TẬP</Text>
    <Text style={styles.tieuDe}>Xin chào, Đạt!</Text>
  </View>

  <View style={styles.avatar}>
    <Text style={styles.avatarText}>Đ</Text>
  </View>
</View>
```

Trong đó:

- `View`: Tạo khu vực chứa nội dung.
- `Text`: Hiển thị lời chào và thông tin.
- `flexDirection: 'row'`: Sắp xếp nội dung theo chiều ngang.
- `justifyContent: 'space-between'`: Tạo khoảng cách giữa phần lời chào và biểu tượng.

**Kết quả:** Phần đầu trang có lời chào nổi bật, thông tin sinh viên được đặt trong một thẻ riêng.

**Ảnh minh họa Header:**

![Header](images/header.png)

### 6.2. StatCard.js – Thẻ thống kê

**Nhiệm vụ:**

Hiển thị các số liệu tổng quan về tình trạng học tập.

Ứng dụng có ba thẻ thống kê:

- Tổng môn học.
- Đang học.
- Hoàn thành.

**Cách thực hiện:**

Em xây dựng `StatCard` thành một component có thể tái sử dụng. Các thông tin như số lượng, tiêu đề và màu sắc được truyền vào thông qua `props`.

Ví dụ:

```javascript
export default function StatCard({
  soLuong,
  tieuDe,
  mauNen,
  mauSo
}) {
  return (
    <View style={[styles.card, { backgroundColor: mauNen }]}>
      <Text style={[styles.soLuong, { color: mauSo }]}>
        {String(soLuong).padStart(2, '0')}
      </Text>

      <Text style={styles.tieuDe}>{tieuDe}</Text>
    </View>
  );
}
```

Khi sử dụng:

```javascript
<StatCard
  soLuong={monHoc.length}
  tieuDe="Tổng môn học"
  mauNen={MAU.giay}
  mauSo={MAU.nau}
/>
```

Trong đó:

- `soLuong`: Số lượng cần hiển thị.
- `tieuDe`: Tên của thẻ thống kê.
- `mauNen`: Màu nền.
- `mauSo`: Màu của số liệu.
- `padStart(2, '0')`: Giúp số liệu có hai chữ số, ví dụ 6 hiển thị thành 06.

**Kết quả:** Có thể sử dụng cùng một component cho nhiều loại thống kê mà không cần viết lại giao diện.

**Ảnh minh họa StatCard:**

![StatCard](images/statcard.png)

### 6.3. CourseCard.js – Thẻ môn học

**Nhiệm vụ:**

Hiển thị thông tin của từng môn học, bao gồm:

- Số thứ tự.
- Tên môn học.
- Mô tả.
- Phần trăm tiến độ.
- Trạng thái học tập.
- Thanh tiến độ.

**Cách thực hiện:**

Component nhận dữ liệu thông qua `monHoc` và `index`.

```javascript
export default function CourseCard({ monHoc, index }) {
  const daHoanThanh = monHoc.trangThai === 'Hoàn thành';

  const mauTrangThai = daHoanThanh
    ? MAU.xanhReu
    : monHoc.tienDo === 0
      ? MAU.nauNhat
      : MAU.cam;

  // Phần giao diện hiển thị bên dưới
}
```

Đoạn code trên kiểm tra trạng thái môn học để lựa chọn màu phù hợp:

- Hoàn thành: xanh rêu.
- Đang học: cam đất.
- Chưa bắt đầu: nâu nhạt.

Thanh tiến độ sử dụng thuộc tính `width` để thay đổi chiều dài theo phần trăm hoàn thành:

```javascript
<View
  style={[
    styles.thanhTienDo,
    {
      width: `${monHoc.tienDo}%`,
      backgroundColor: mauTrangThai,
    },
  ]}
/>
```

Ví dụ, nếu `tienDo` bằng 70 thì thanh tiến độ chiếm 70% chiều rộng khu vực chứa.

**Kết quả:** Mỗi môn học được hiển thị thành một thẻ riêng, có thông tin và tiến độ trực quan.

**Ảnh minh họa CourseCard:**

![CourseCard](images/coursecard.png)

### 6.4. BottomMenu.js – Thanh điều hướng

**Nhiệm vụ:**

Hiển thị thanh menu ở phía dưới màn hình, gồm bốn mục:

- Tổng quan.
- Môn học.
- Lịch học.
- Cá nhân.

**Cách thực hiện:**

Em sử dụng một mảng dữ liệu để lưu các mục menu:

```javascript
const danhSachMenu = [
  { id: 'home', ten: 'Tổng quan', icon: '⌂' },
  { id: 'course', ten: 'Môn học', icon: '▤' },
  { id: 'calendar', ten: 'Lịch học', icon: '▦' },
  { id: 'profile', ten: 'Cá nhân', icon: '♙' },
];
```

Sau đó sử dụng `map()` để tạo các nút điều hướng:

```javascript
{danhSachMenu.map((item) => {
  const duocChon = dangChon === item.id;

  return (
    <TouchableOpacity
      key={item.id}
      onPress={() => onChon(item.id)}
    >
      <Text>{item.icon}</Text>
      <Text>{item.ten}</Text>
    </TouchableOpacity>
  );
})}
```

Trong đó:

- `TouchableOpacity`: Tạo vùng có thể nhấn.
- `map()`: Duyệt qua danh sách menu.
- `dangChon`: Xác định tab đang được chọn.
- `onChon`: Gửi lựa chọn của người dùng về component quản lý.

**Kết quả:** Thanh menu có thể sử dụng chung cho cả bốn màn hình. Mục đang được chọn có màu cam đất để dễ nhận biết.

**Ảnh minh họa BottomMenu:**

![BottomMenu](images/bottommenu.png)

## 7. Giải thích các màn hình

### 7.1. TrangChu.js – Màn hình tổng quan

Đây là màn hình đầu tiên khi mở ứng dụng.

Các thành phần được kết hợp:

- `Header`: Hiển thị thông tin sinh viên.
- `StatCard`: Hiển thị số liệu thống kê.
- `CourseCard`: Hiển thị danh sách môn học.

Để lấy số lượng môn học theo từng trạng thái, em sử dụng `filter()`.

Ví dụ:

```javascript
const dangHoc = monHoc.filter(
  item => item.trangThai === 'Đang học'
).length;
```

Đoạn code sẽ lọc những môn có trạng thái là Đang học, sau đó lấy số lượng bằng `length`.

Tương tự, ứng dụng tính số môn đã hoàn thành.

Để hiển thị danh sách môn học:

```javascript
{monHoc.map((item, index) => (
  <CourseCard
    key={item.id}
    monHoc={item}
    index={index}
  />
))}
```

Nhờ vậy, khi dữ liệu môn học thay đổi, danh sách giao diện cũng được cập nhật theo.

**Ảnh giao diện Trang chủ:**

![TrangChu](images/trangchu.png)

### 7.2. MonHoc.js – Màn hình môn học

Màn hình này tập trung vào danh sách môn học.

Các nội dung chính:

- Tổng số môn học.
- Số môn đang học.
- Danh sách môn học.
- Tiến độ và trạng thái từng môn.

Em tiếp tục sử dụng `CourseCard` thay vì xây dựng lại thẻ môn học. Điều này giúp giao diện giữa Trang chủ và Môn học thống nhất.

**Ảnh giao diện Môn học:**

![MonHoc](images/monhoc.png)

### 7.3. LichHoc.js – Màn hình lịch học

Màn hình lịch học được thiết kế theo dạng lịch tuần.

Các chức năng:

- Hiển thị các ngày từ thứ Hai đến Chủ nhật.
- Cho phép nhấn chọn từng ngày.
- Hiển thị danh sách buổi học tương ứng.
- Hiển thị giờ bắt đầu, giờ kết thúc, tên môn và phòng học.
- Thông báo khi ngày được chọn chưa có lịch học.

Để xử lý ngày được chọn, em sử dụng `useState`:

```javascript
const [ngayChon, setNgayChon] = useState('T2');
```

Khi người dùng nhấn vào một ngày:

```javascript
onPress={() => setNgayChon(item.id)}
```

Ứng dụng cập nhật trạng thái ngày đang chọn.

Sau đó dùng `filter()` để lấy các buổi học tương ứng:

```javascript
const lichTrongNgay = danhSachLich.filter(
  item => item.thu === ngayChon
);
```

**Ảnh giao diện Lịch học:**

![LichHoc](images/lichhoc.png)

*Lưu ý: Dữ liệu thời gian biểu là dữ liệu mẫu để minh họa chức năng giao diện, không phải lịch học chính thức.*

### 7.4. CaNhan.js – Màn hình cá nhân

Màn hình cá nhân được chia thành các khu vực:

- Thông tin đại diện.
- Họ và tên.
- Mã sinh viên.
- Lớp học.
- Trường học.
- Danh sách tiện ích.

Thông tin được lưu trong các mảng dữ liệu và hiển thị bằng `map()`.

Ví dụ:

```javascript
const thongTin = [
  { nhan: 'Họ và tên', giaTri: 'Võ Tiến Đạt' },
  { nhan: 'Mã sinh viên', giaTri: 'CDCNTT18B09' },
  { nhan: 'Lớp', giaTri: 'CĐ-CNTT18B' },
];
```

Sau đó hiển thị từng dòng:

```javascript
{thongTin.map((item, index) => (
  <View key={item.nhan}>
    <Text>{item.nhan}</Text>
    <Text>{item.giaTri}</Text>
  </View>
))}
```

Cách làm này giúp việc thay đổi thông tin cá nhân thuận tiện hơn.

**Ảnh giao diện Cá nhân:**

![CaNhan](images/canhan.png)

## 8. Cách điều hướng giữa các màn hình trong App.js

File `App.js` là nơi quản lý màn hình đang được hiển thị.

Em sử dụng `useState` để lưu tab hiện tại:

```javascript
const [tabHienTai, setTabHienTai] = useState('home');
```

Tiếp theo, sử dụng `switch...case` để lựa chọn màn hình:

```javascript
const hienThiManHinh = () => {
  switch (tabHienTai) {
    case 'home':
      return <TrangChu />;

    case 'course':
      return <MonHoc />;

    case 'calendar':
      return <LichHoc />;

    case 'profile':
      return <CaNhan />;

    default:
      return <TrangChu />;
  }
};
```

Khi nhấn một mục trong `BottomMenu`, trạng thái `tabHienTai` thay đổi. Hàm `hienThiManHinh()` dựa vào trạng thái đó để hiển thị đúng màn hình.

Phần kết hợp menu và nội dung:

```javascript
<View style={styles.noiDung}>
  {hienThiManHinh()}
</View>

<BottomMenu
  dangChon={tabHienTai}
  onChon={setTabHienTai}
/>
```

Nhờ cách tổ chức này, thanh điều hướng được đặt bên ngoài các màn hình và dùng chung cho toàn bộ ứng dụng.

## 9. Dữ liệu môn học

File sử dụng: `data/monHoc.js`

Em tách dữ liệu môn học ra khỏi giao diện để dễ quản lý và tái sử dụng.

Danh sách gồm 6 môn:

| STT | Tên môn học | Tiến độ minh họa | Trạng thái |
|---|---|---:|---|
| 01 | React Native | 70% | Đang học |
| 02 | Node.js | 50% | Đang học |
| 03 | Lập trình Web | 35% | Đang học |
| 04 | Mạng máy tính | 100% | Hoàn thành |
| 05 | Lập trình Python | 100% | Hoàn thành |
| 06 | Phân tích thiết kế hệ thống | 0% | Chưa bắt đầu |

Mỗi môn học có các thuộc tính:

- `id`: Mã định danh của môn.
- `ten`: Tên môn học.
- `moTa`: Mô tả ngắn.
- `tienDo`: Phần trăm tiến độ.
- `trangThai`: Trạng thái môn học.
- `mau`: Màu nền của thẻ môn học.

Ví dụ:

```javascript
{
  id: 'MH01',
  ten: 'React Native',
  moTa: 'Phát triển ứng dụng di động',
  tienDo: 70,
  trangThai: 'Đang học',
  mau: '#F2DFD0',
}
```

Dữ liệu được xuất ra bằng:

```javascript
export default monHoc;
```

Các màn hình có thể import dữ liệu này để sử dụng.

## 10. Kết quả thực hiện

Sau khi hoàn thành, ứng dụng có các nội dung sau:

| Thành phần | Kết quả |
|---|---|
| Header | Hoàn thành |
| StatCard | Hoàn thành |
| CourseCard | Hoàn thành |
| BottomMenu | Hoàn thành |
| TrangChu | Hoàn thành |
| MonHoc | Hoàn thành |
| LichHoc | Hoàn thành |
| CaNhan | Hoàn thành |
| Điều hướng 4 tab | Hoàn thành |

### Những kiến thức đã thực hành

Thông qua bài tập, em đã thực hành:

1. Cách chia giao diện React Native thành nhiều component.
2. Cách truyền dữ liệu giữa các component bằng `props`.
3. Cách quản lý trạng thái bằng `useState`.
4. Cách sử dụng `map()` để hiển thị danh sách.
5. Cách sử dụng `filter()` để lọc dữ liệu.
6. Cách sử dụng `StyleSheet` để định dạng giao diện.
7. Cách tổ chức thư mục và tái sử dụng component.
8. Cách kết hợp nhiều màn hình trong một ứng dụng.

### Một số giới hạn hiện tại

Ứng dụng được xây dựng tập trung vào phần giao diện và mô phỏng chức năng theo yêu cầu bài tập.

- Dữ liệu môn học và lịch học đang sử dụng dữ liệu mẫu.
- Lịch học chưa kết nối với cơ sở dữ liệu.
- Các mục tiện ích ở màn hình Cá nhân mới dừng ở mức giao diện.
- Ứng dụng chưa có chức năng đăng nhập hoặc đồng bộ dữ liệu.

## 11. Kết luận

Qua bài tập này, em đã hoàn thành giao diện ứng dụng học tập LearningApp bằng React Native.

Trong quá trình thực hiện, em tập trung vào việc chia nhỏ các thành phần giao diện, sử dụng dữ liệu riêng và quản lý trạng thái để tạo ra một ứng dụng có cấu trúc rõ ràng.

Điểm em muốn thể hiện trong bài là concept CAMPUS NOTE, với phong cách sổ tay học tập và cách phối màu riêng. Bên cạnh đó, việc tách các component như Header, StatCard, CourseCard và BottomMenu giúp mã nguồn dễ đọc, dễ chỉnh sửa và có thể sử dụng lại ở nhiều màn hình.

**LearningApp – CAMPUS NOTE**

*Học tập hôm nay, kiến tạo ngày mai.*
