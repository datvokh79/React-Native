# Bt06 - OfflineNoteApp

## 1. Thông tin bài tập

- Họ và tên: Võ Tiến Đạt
- Lớp: CĐ-CNTT18B
- Mã sinh viên: CDCNTT18B09
- Bài tập: Bt06
- Tên bài nộp: OfflineNoteApp
- Tên ứng dụng: MoodNote
- Công nghệ: React Native, Expo, JavaScript
- Link ứng dụng Expo: [https://snack.expo.dev/@tiendatkh79/offlinenoteapp]
- Link GitHub Bt06: [https://github.com/datvokh79/React-Native/tree/main/Bai03/Bt06]

## 2. Giới thiệu ứng dụng

MoodNote là ứng dụng ghi chú cảm xúc được xây dựng bằng React Native và Expo. Người dùng có thể ghi lại những việc diễn ra trong ngày, lựa chọn cảm xúc, phân loại ghi chú và xem lại lịch sử cảm xúc của mình.

Em lựa chọn phong cách giao diện Pastel Mood Journal với màu hồng đào, tím lavender và các thành phần bo góc. Mỗi cảm xúc được thể hiện bằng biểu tượng riêng để người dùng có thể nhận biết nhanh khi xem lại ghi chú.

Ứng dụng sử dụng AsyncStorage để lưu dữ liệu trên thiết bị, giúp người dùng có thể xem và quản lý ghi chú mà không cần kết nối đến cơ sở dữ liệu trực tuyến.

## 3. Các chức năng đã xây dựng

- Thêm, sửa và xóa ghi chú.
- Lựa chọn cảm xúc khi viết ghi chú.
- Phân loại ghi chú theo danh mục.
- Tìm kiếm và lọc ghi chú.
- Đánh dấu ghi chú quan trọng.
- Vuốt sang trái để thực hiện thao tác xóa.
- Vuốt sang phải để đánh dấu quan trọng.
- Sao chép nội dung ghi chú.
- Lưu và khôi phục bản nháp.
- Lưu dữ liệu khi đóng và mở lại ứng dụng.
- Xem thống kê cảm xúc theo tuần và tháng.

## 4. Công nghệ và thư viện sử dụng

| Thư viện | Mục đích sử dụng |
|---|---|
| React Native | Xây dựng giao diện và xử lý thao tác |
| Expo | Chạy thử ứng dụng trên Snack |
| AsyncStorage | Lưu ghi chú và bản nháp trên thiết bị |
| expo-linear-gradient | Tạo nền chuyển màu |
| @expo/vector-icons | Hiển thị biểu tượng |
| react-native-svg | Vẽ các thành phần biểu đồ |
| expo-clipboard | Sao chép nội dung |
| react-native-safe-area-context | Tránh giao diện bị che bởi vùng hệ thống |
| react-native-paper | Hỗ trợ các thành phần giao diện |

## 5. Cấu trúc mã nguồn

```text
OfflineNoteApp/
├── App.js
├── GiaoDien.js
├── DuLieuMau.js
├── LuuTru.js
├── ChonCamXuc.js
├── DanhSachGhiChu.js
├── TheGhiChu.js
├── SoanGhiChu.js
├── ThongKe.js
├── BoLocDanhMuc.js
├── images/
└── README.md
```

### Nhiệm vụ của từng file

| File | Chức năng |
|---|---|
| App.js | Điều khiển màn hình, quản lý dữ liệu và điều hướng |
| GiaoDien.js | Khai báo màu sắc, kích thước và style chung |
| DuLieuMau.js | Cung cấp dữ liệu ghi chú và cảm xúc mẫu |
| LuuTru.js | Xử lý lưu, đọc và xóa dữ liệu trên thiết bị |
| ChonCamXuc.js | Hiển thị và lựa chọn cảm xúc |
| DanhSachGhiChu.js | Hiển thị danh sách và xử lý tìm kiếm |
| TheGhiChu.js | Hiển thị từng ghi chú và thao tác vuốt |
| SoanGhiChu.js | Giao diện nhập và chỉnh sửa ghi chú |
| ThongKe.js | Tổng hợp dữ liệu và hiển thị thống kê |
| BoLocDanhMuc.js | Lựa chọn danh mục để lọc ghi chú |
| README.md | Mô tả và hướng dẫn sử dụng bài tập |

## 6. Giao diện và cách hoạt động

### 6.1. Màn hình chính - App.js

App.js là file điều khiển chính của ứng dụng. Tại đây, em quản lý màn hình hiện tại, danh sách ghi chú, cảm xúc được chọn và dữ liệu bản nháp.

Ứng dụng có các khu vực chính gồm trang chủ, nhật ký, viết ghi chú và thống kê.

Các trạng thái được quản lý bằng useState để giao diện tự cập nhật khi dữ liệu thay đổi.

Ví dụ:

```javascript
const [notes, setNotes] = useState([]);
const [selectedMood, setSelectedMood] = useState('happy');
```

- `notes` chứa danh sách ghi chú hiện tại.
- `setNotes` cập nhật danh sách ghi chú.
- `selectedMood` lưu cảm xúc đang được lựa chọn.
- `setSelectedMood` thay đổi cảm xúc khi người dùng thao tác.

Ứng dụng sử dụng SafeAreaProvider và SafeAreaView để hạn chế việc nội dung bị che bởi thanh trạng thái hoặc thanh điều hướng của thiết bị.

**Hình ảnh giao diện trang chủ:**

![Giao diện trang chủ MoodNote](images/01-trang-chu.png)

### 6.2. Giao diện chung - GiaoDien.js

File GiaoDien.js được sử dụng để tập trung các thuộc tính giao diện, giúp những màn hình có sự đồng nhất về màu sắc, khoảng cách, kích thước chữ và độ bo góc.

Các thành phần được thiết kế theo phong cách pastel, sử dụng màu hồng đào kết hợp tím nhạt.

Ví dụ cách tạo style cho thẻ ghi chú:

```javascript
const styles = StyleSheet.create({
  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    marginBottom: 12,
  },
});
```

Trong đó:

- `backgroundColor`: màu nền của thẻ.
- `borderRadius`: tạo góc bo tròn.
- `padding`: khoảng cách giữa nội dung và viền.
- `marginBottom`: khoảng cách giữa các thẻ ghi chú.

Việc tách style giúp em dễ thay đổi giao diện mà không phải chỉnh sửa toàn bộ logic của ứng dụng.

**Hình ảnh trước và sau khi thay đổi style:**

![Thay đổi giao diện thẻ ghi chú](images/02-thay-doi-style.png)

### 6.3. Nền chuyển màu

Ứng dụng sử dụng thư viện expo-linear-gradient để tạo nền chuyển màu thay vì sử dụng một màu nền cố định.

Ví dụ:

```javascript
import { LinearGradient } from 'expo-linear-gradient';

<LinearGradient
  colors={['#FFE4D6', '#E8D9FF']}
  style={{ flex: 1 }}
>
  {/* Nội dung màn hình */}
</LinearGradient>
```

Thuộc tính `colors` chứa các màu được chuyển tiếp. `flex: 1` giúp nền mở rộng theo không gian của màn hình.

**Hình ảnh nền chuyển màu:**

![Nền pastel](images/03-nen-pastel.png)

### 6.4. Lựa chọn cảm xúc - ChonCamXuc.js

Component ChonCamXuc hiển thị các biểu tượng cảm xúc để người dùng lựa chọn khi viết ghi chú.

Khi nhấn vào một cảm xúc, component gửi giá trị được chọn về component cha thông qua callback.

Ví dụ cách truyền dữ liệu:

```javascript
<ChonCamXuc
  value={selectedMood}
  onChange={setSelectedMood}
/>
```

- `value`: cảm xúc đang được chọn.
- `onChange`: cập nhật cảm xúc khi người dùng nhấn.
- Cảm xúc được chọn có trạng thái hiển thị khác với các cảm xúc còn lại.

**Hình ảnh trước và sau khi chọn cảm xúc:**

![Lựa chọn cảm xúc](images/04-chon-cam-xuc.png)

### 6.5. Soạn ghi chú - SoanGhiChu.js

Component này chứa các thành phần nhập liệu để người dùng viết mới hoặc chỉnh sửa ghi chú.

Các thông tin gồm tiêu đề, nội dung, cảm xúc và danh mục.

React Native sử dụng TextInput để nhận dữ liệu nhập từ bàn phím.

Ví dụ:

```javascript
<TextInput
  value={draft.title}
  placeholder="Nhập tiêu đề ghi chú"
  onChangeText={(value) =>
    onChange({ ...draft, title: value })
  }
/>
```

Khi người dùng nhập tiêu đề, giá trị mới được cập nhật vào bản nháp. Cách sử dụng toán tử spread giúp giữ lại những thông tin khác của bản nháp.

Khi nhấn lưu, ứng dụng xử lý dữ liệu và cập nhật danh sách ghi chú.

**Hình ảnh giao diện viết ghi chú:**

![Soạn ghi chú](images/05-soan-ghi-chu.png)

### 6.6. Danh sách ghi chú - DanhSachGhiChu.js

Component DanhSachGhiChu chịu trách nhiệm hiển thị các ghi chú đã lưu.

Danh sách hỗ trợ tìm kiếm, lọc theo danh mục và hiển thị ghi chú quan trọng.

FlatList được sử dụng để hiển thị danh sách dữ liệu theo từng phần tử.

Ví dụ:

```javascript
<FlatList
  data={notes}
  keyExtractor={(item) => String(item.id)}
  renderItem={({ item }) => (
    <TheGhiChu
      note={item}
      onEdit={onEdit}
      onDelete={onDelete}
      onImportant={onImportant}
    />
  )}
/>
```

- `data`: danh sách ghi chú cần hiển thị.
- `keyExtractor`: tạo khóa nhận diện từng ghi chú.
- `renderItem`: xác định component hiển thị cho mỗi phần tử.

**Hình ảnh danh sách ghi chú:**

![Danh sách ghi chú](images/06-danh-sach.png)

### 6.7. Thẻ ghi chú - TheGhiChu.js

Mỗi ghi chú được tách thành một component riêng để có thể sử dụng lại trong danh sách.

Thẻ hiển thị tiêu đề, nội dung, cảm xúc, danh mục và trạng thái quan trọng.

Ngoài việc hiển thị thông tin, thẻ còn hỗ trợ thao tác vuốt ngang bằng PanResponder và Animated.

- Vuốt sang trái: hiển thị thao tác xóa.
- Vuốt sang phải: đánh dấu hoặc bỏ đánh dấu quan trọng.
- Khi thẻ ở trạng thái bình thường, các nút thao tác phía sau không được hiển thị.

Ví dụ tạo bộ xử lý thao tác vuốt:

```javascript
const panResponder = PanResponder.create({
  onMoveShouldSetPanResponder: (_, gesture) =>
    Math.abs(gesture.dx) > 10 &&
    Math.abs(gesture.dx) > Math.abs(gesture.dy),
});
```

`gesture.dx` biểu thị độ dịch chuyển theo chiều ngang. Việc so sánh với `gesture.dy` giúp phân biệt thao tác vuốt ngang với thao tác cuộn danh sách theo chiều dọc.

Khi xóa ghi chú, ứng dụng sử dụng Alert để yêu cầu xác nhận nhằm tránh xóa nhầm dữ liệu.

**Hình ảnh các trạng thái của thẻ:**

![Thẻ bình thường](images/07-the-binh-thuong.png)

![Vuốt trái để xóa](images/08-vuot-trai.png)

![Vuốt phải đánh dấu quan trọng](images/09-vuot-phai.png)

![Hộp thoại xác nhận xóa](images/10-xac-nhan-xoa.png)

### 6.8. Lọc danh mục - BoLocDanhMuc.js

Component này giúp người dùng lọc ghi chú theo từng danh mục.

Khi lựa chọn một danh mục, danh sách chỉ hiển thị những ghi chú phù hợp. Khi chọn tất cả, danh sách được hiển thị đầy đủ trở lại.

Giao diện danh mục được thiết kế dạng nút bo tròn để dễ thao tác trên điện thoại.

**Hình ảnh khi chọn danh mục:**

![Bộ lọc danh mục](images/11-loc-danh-muc.png)

### 6.9. Tìm kiếm ghi chú

Chức năng tìm kiếm giúp người dùng tìm lại ghi chú theo nội dung nhập vào ô tìm kiếm.

Ví dụ cách lọc theo tiêu đề:

```javascript
const filteredNotes = notes.filter((note) =>
  note.title
    .toLowerCase()
    .includes(searchText.toLowerCase().trim())
);
```

Phương thức `filter()` tạo danh sách mới dựa trên điều kiện tìm kiếm. `toLowerCase()` giúp tìm kiếm không phân biệt chữ hoa và chữ thường.

**Hình ảnh kết quả tìm kiếm:**

![Tìm kiếm ghi chú](images/12-tim-kiem.png)

### 6.10. Lưu trữ dữ liệu - LuuTru.js

Ứng dụng sử dụng AsyncStorage để lưu dữ liệu trên thiết bị.

Dữ liệu ghi chú được chuyển sang chuỗi JSON trước khi lưu và được chuyển trở lại thành mảng khi đọc.

Ví dụ:

```javascript
import AsyncStorage from
  '@react-native-async-storage/async-storage';

const saveNotes = async (notes) => {
  await AsyncStorage.setItem(
    'notes',
    JSON.stringify(notes)
  );
};

const loadNotes = async () => {
  const data = await AsyncStorage.getItem('notes');
  return data ? JSON.parse(data) : [];
};
```

- `setItem()`: lưu dữ liệu theo khóa.
- `getItem()`: đọc dữ liệu đã lưu.
- `JSON.stringify()`: chuyển dữ liệu JavaScript thành chuỗi.
- `JSON.parse()`: chuyển chuỗi JSON trở lại dữ liệu JavaScript.
- `async/await`: chờ thao tác lưu hoặc đọc hoàn tất.

Nhờ đó, ghi chú không chỉ tồn tại trong bộ nhớ khi ứng dụng đang chạy mà còn có thể được đọc lại sau khi mở ứng dụng.

**Hình ảnh kiểm tra lưu dữ liệu:**

![Ghi chú trước khi đóng ứng dụng](images/13-truoc-khi-dong.png)

![Ghi chú sau khi mở lại](images/14-sau-khi-mo.png)

### 6.11. Lưu và khôi phục bản nháp

Khi đang viết ghi chú nhưng chưa nhấn lưu, ứng dụng có cơ chế lưu bản nháp để hạn chế mất nội dung.

AppState được sử dụng để theo dõi trạng thái hoạt động của ứng dụng. Khi ứng dụng chuyển sang trạng thái nền, dữ liệu bản nháp có thể được lưu vào AsyncStorage.

Khi mở lại ứng dụng, dữ liệu bản nháp được đọc để khôi phục nội dung đang viết.

Sau khi lưu ghi chú chính thức, bản nháp được xóa để tránh khôi phục lại nội dung cũ.

**Hình ảnh kiểm tra bản nháp:**

![Nội dung bản nháp](images/15-ban-nhap.png)

![Khôi phục bản nháp](images/16-khoi-phuc-ban-nhap.png)

### 6.12. Sao chép nội dung

Ứng dụng sử dụng expo-clipboard để sao chép nội dung ghi chú vào bộ nhớ tạm.

Ví dụ:

```javascript
import * as Clipboard from 'expo-clipboard';

const copyNote = async (content) => {
  await Clipboard.setStringAsync(content);
};
```

Sau khi sao chép, người dùng có thể dán nội dung vào ứng dụng khác.

**Hình ảnh thao tác sao chép:**

![Sao chép nội dung](images/17-sao-chep.png)

### 6.13. Thống kê cảm xúc - ThongKe.js

Component ThongKe tổng hợp dữ liệu ghi chú để hiển thị tình hình cảm xúc của người dùng theo thời gian.

Người dùng có thể chuyển đổi giữa thống kê theo tuần và theo tháng.

Dữ liệu thống kê được tính từ các ghi chú đã lưu, dựa trên ngày tạo và loại cảm xúc.

Biểu đồ giúp người dùng nhận biết cảm xúc nào xuất hiện nhiều hơn trong khoảng thời gian đang xem.

Thư viện react-native-svg hỗ trợ xây dựng các thành phần đồ họa của biểu đồ.

**Thống kê theo tuần:**

![Thống kê tuần](images/18-thong-ke-tuan.png)

**Thống kê theo tháng:**

![Thống kê tháng](images/19-thong-ke-thang.png)

## 7. Cách các component trao đổi dữ liệu

App.js giữ vai trò quản lý dữ liệu chính và truyền dữ liệu xuống các component thông qua props.

Khi người dùng thao tác, component con gọi callback để thông báo cho App.js cập nhật dữ liệu.

```text
App.js
│
├── ChonCamXuc
├── SoanGhiChu
├── DanhSachGhiChu
│   ├── BoLocDanhMuc
│   └── TheGhiChu
└── ThongKe
```

Ví dụ khi người dùng đánh dấu một ghi chú quan trọng:

1. Người dùng vuốt thẻ ghi chú.
2. TheGhiChu nhận diện thao tác.
3. Component gọi callback đánh dấu quan trọng.
4. App.js cập nhật danh sách ghi chú.
5. Dữ liệu được lưu lại.
6. Giao diện hiển thị trạng thái mới.

Cách chia component giúp từng file có nhiệm vụ rõ ràng và thuận tiện khi sửa lỗi hoặc thay đổi giao diện.

## 8. Hướng dẫn chạy ứng dụng

### Chạy trên Expo Snack

1. Truy cập https://snack.expo.dev/
2. Mở đường dẫn ứng dụng đã nộp.
3. Kiểm tra các dependencies.
4. Chọn chế độ xem trước Android hoặc Web.
5. Thực hiện thêm ghi chú và kiểm tra các chức năng.

Có thể sử dụng Expo Go trên điện thoại để mở ứng dụng bằng mã QR nếu phiên bản và thư viện tương thích.

## 9. Kiểm tra chức năng

| Chức năng | Cách kiểm tra |
|---|---|
| Thêm ghi chú | Nhập nội dung và nhấn lưu |
| Chỉnh sửa | Mở ghi chú và thay đổi nội dung |
| Xóa | Vuốt trái và xác nhận |
| Quan trọng | Vuốt sang phải |
| Tìm kiếm | Nhập từ khóa |
| Lọc danh mục | Chọn một danh mục |
| Lưu offline | Đóng và mở lại ứng dụng |
| Bản nháp | Rời màn hình khi đang viết rồi mở lại |
| Sao chép | Sao chép và dán nội dung |
| Thống kê | Chuyển giữa tuần và tháng |

## 10. Kết quả thực hiện

Qua bài tập này, em đã thực hành cách chia ứng dụng React Native thành nhiều component, quản lý dữ liệu bằng state, truyền dữ liệu bằng props và xử lý thao tác của người dùng.

Em cũng tìm hiểu cách lưu dữ liệu bằng AsyncStorage, theo dõi trạng thái ứng dụng bằng AppState và sử dụng PanResponder để xử lý thao tác vuốt.

Trong quá trình xây dựng giao diện, em tập trung điều chỉnh màu sắc, khoảng cách, độ bo góc và bố cục để các màn hình có sự thống nhất.

## 11. Link nộp bài

- Expo Snack: [OfflineNoteApp](https://snack.expo.dev/@tiendatkh79/offlinenoteapp)
- GitHub: [Bt06]((https://github.com/datvokh79/React-Native/tree/main/Bai03/Bt06))