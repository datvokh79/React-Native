# TH01 – Ứng dụng ghi chú React Native

## Giới thiệu

Trong bài TH01, em xây dựng ứng dụng ghi chú bằng React Native và Expo. Ứng dụng có 3 màn hình chính gồm danh sách ghi chú, chi tiết ghi chú và biểu mẫu nhập ghi chú.

Người dùng có thể xem danh sách, chọn một ghi chú để đọc nội dung, thêm ghi chú mới và sửa ghi chú đã có.

Bài này giúp em thực hành cách chia giao diện thành các component, truyền dữ liệu qua props và quản lý trạng thái bằng `useState`.

## 1. Nội dung bài làm

Các chức năng được viết trong dự án

- Hiển thị danh sách ghi chú.
- Chọn ghi chú để xem chi tiết.
- Thêm ghi chú bằng biểu mẫu.
- Chỉnh sửa tiêu đề và nội dung ghi chú.
- Quay lại danh sách.
- Hiển thị thông báo khi bỏ trống tiêu đề hoặc nội dung.
- Tách `NoteCard` thành component dùng lại cho từng ghi chú.

Mỗi ghi chú có dữ liệu dạng object.

```javascript
{
  id: '1',
  title: 'Lịch học',
  content: 'Học React Native vào thứ hai.'
}
```

Trong đó

- `id` dùng để phân biệt các ghi chú.
- `title` là tiêu đề.
- `content` là nội dung ghi chú.

Ở bài này, danh sách được lưu trong state. Khi tải lại toàn bộ ứng dụng, các ghi chú mới thêm có thể mất. Phần lưu dữ liệu bằng SQLite sẽ được thực hiện ở TH03.

## 2. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- Visual Studio Code
- Expo Go

Các thành phần chính đã dùng trong code

- `View` để bố trí giao diện.
- `Text` để hiển thị chữ.
- `TextInput` để nhập tiêu đề và nội dung.
- `FlatList` để hiển thị danh sách.
- `Pressable` và `TouchableOpacity` để xử lý thao tác nhấn.
- `ScrollView` để cuộn màn hình chi tiết và biểu mẫu.
- `StyleSheet` để định nghĩa kiểu hiển thị.
- `Alert` để thông báo khi dữ liệu nhập chưa hợp lệ.
- `useState` để quản lý dữ liệu và màn hình hiện tại.

## 3. Cấu trúc thư mục

```text
th01-notes/
├── App.js
├── app.json
├── index.js
├── package.json
├── README.md
└── src/
    ├── components/
    │   └── NoteCard.js
    └── screens/
        ├── NotesListScreen.js
        ├── NoteDetailScreen.js
        └── NoteFormScreen.js
```

Em chia code theo từng phần để dễ tìm khi cần sửa.

- `App.js` quản lý danh sách ghi chú và chuyển màn hình.
- `NoteCard.js` hiển thị từng ghi chú.
- `NotesListScreen.js` hiển thị danh sách và nút thêm.
- `NoteDetailScreen.js` hiển thị nội dung chi tiết.
- `NoteFormScreen.js` dùng để thêm và sửa ghi chú.

## 4. Giải thích code

### 4.1. App.js

Trong `App.js`, em dùng `useState` để quản lý danh sách và màn hình hiện tại.

```javascript
const [notes, setNotes] = useState([
  {
    id: '1',
    title: 'Lịch học',
    content: 'Học React Native vào thứ hai.',
  },
  {
    id: '2',
    title: 'Bài tập',
    content: 'Hoàn thành bài thực hành TH01.',
  },
]);

const [screen, setScreen] = useState('list');
const [selectedId, setSelectedId] = useState(null);
```

`notes` là mảng chứa các ghi chú.

`setNotes` dùng để cập nhật mảng khi thêm hoặc sửa.

`screen` lưu màn hình hiện tại.

- `list` là màn hình danh sách.
- `detail` là màn hình chi tiết.
- `form` là màn hình nhập hoặc sửa.

`selectedId` lưu id của ghi chú đang được chọn. Khi chưa chọn ghi chú nào, giá trị này là `null`.

Em tìm ghi chú được chọn bằng `find()`.

```javascript
const selectedNote =
  notes.find((note) => note.id === selectedId) ?? null;
```

Nếu tìm thấy thì `selectedNote` chứa ghi chú tương ứng. Nếu không tìm thấy thì giá trị là `null`.

### Mở chi tiết ghi chú

```javascript
function openDetail(note) {
  setSelectedId(note.id);
  setScreen('detail');
}
```

Khi nhấn một ghi chú, hàm nhận ghi chú đó qua tham số `note`.

`setSelectedId(note.id)` lưu id để biết người dùng đang xem ghi chú nào.

`setScreen('detail')` chuyển sang màn hình chi tiết.

### Mở biểu mẫu thêm mới

```javascript
function openAdd() {
  setSelectedId(null);
  setScreen('form');
}
```

Khi thêm mới, em đặt `selectedId` về `null` để biểu mẫu mở với dữ liệu trống.

Khi sửa ghi chú, ứng dụng giữ id đã chọn và chuyển sang màn hình biểu mẫu.

```javascript
function openEdit() {
  setScreen('form');
}
```

### Lưu ghi chú

```javascript
function saveNote(data) {
  if (selectedId !== null) {
    setNotes((previous) =>
      previous.map((note) =>
        note.id === selectedId
          ? { ...note, ...data }
          : note
      )
    );
  } else {
    const newNote = {
      id: Date.now().toString(),
      title: data.title,
      content: data.content,
    };

    setNotes((previous) => [newNote, ...previous]);
  }

  goToList();
}
```

Hàm `saveNote` xử lý hai trường hợp.

Nếu đã có `selectedId`, ứng dụng dùng `map()` để tìm và cập nhật ghi chú cần sửa. Các ghi chú khác được giữ nguyên.

Nếu `selectedId` bằng `null`, ứng dụng tạo một object mới rồi thêm vào đầu mảng.

Sau khi lưu, hàm `goToList()` đưa người dùng về danh sách.

### 4.2. NoteCard.js

File nằm trong `src/components/`.

```javascript
export default function NoteCard({ note, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <Text style={styles.title}>{note.title}</Text>

      <Text style={styles.content} numberOfLines={2}>
        {note.content}
      </Text>

      <Text style={styles.link}>Xem chi tiết →</Text>
    </TouchableOpacity>
  );
}
```

`NoteCard` nhận hai props là `note` và `onPress`.

`note` chứa dữ liệu ghi chú cần hiển thị.

`onPress` là hàm được gọi khi người dùng nhấn vào thẻ.

Em dùng `numberOfLines={2}` để phần nội dung trên danh sách chỉ hiển thị tối đa hai dòng. Người dùng có thể mở chi tiết để đọc đầy đủ.

Component này được gọi lại cho từng phần tử trong danh sách.

### 4.3. NotesListScreen.js

File nằm trong `src/screens/`.

Màn hình danh sách import `NoteCard` như sau.

```javascript
import NoteCard from '../components/NoteCard';
```

Đường dẫn `../components/NoteCard` có nghĩa là đi từ thư mục `screens` lên thư mục `src`, sau đó mở file trong `components`.

Phần hiển thị danh sách

```jsx
<FlatList
  data={notes}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <NoteCard
      note={item}
      onPress={() => onSelect(item)}
    />
  )}
  ListEmptyComponent={
    <Text style={styles.empty}>Chưa có ghi chú nào.</Text>
  }
/>
```

`data={notes}` truyền danh sách ghi chú vào `FlatList`.

`keyExtractor` lấy id của từng ghi chú làm key.

`renderItem` tạo một `NoteCard` cho từng phần tử.

Khi nhấn thẻ, `onSelect(item)` gửi ghi chú được chọn về `App.js`. Trong `App.js`, prop `onSelect` được gắn với hàm `openDetail`.

Nếu danh sách rỗng, ứng dụng hiển thị dòng “Chưa có ghi chú nào.”

### 4.4. NoteDetailScreen.js

Màn hình chi tiết nhận `note`, `onBack` và `onEdit` qua props.

```jsx
<ScrollView>
  <Pressable onPress={onBack}>
    <Text>← Quay lại</Text>
  </Pressable>

  <Text>{note.title}</Text>
  <Text>{note.content}</Text>

  <Pressable onPress={onEdit}>
    <Text>Sửa ghi chú</Text>
  </Pressable>
</ScrollView>
```

`note.title` và `note.content` là dữ liệu của ghi chú đang chọn.

Nút Quay lại gọi `onBack` để trở về danh sách.

Nút Sửa ghi chú gọi `onEdit` để mở biểu mẫu.

Em dùng `ScrollView` để người dùng có thể cuộn khi nội dung dài hơn chiều cao màn hình.

### 4.5. NoteFormScreen.js

Màn hình nhập dùng `TextInput` và `useState`.

```javascript
const [title, setTitle] = useState(note?.title ?? '');
const [content, setContent] = useState(note?.content ?? '');
```

Nếu đang sửa, biểu mẫu lấy tiêu đề và nội dung từ ghi chú cũ.

Nếu đang thêm mới, hai ô nhập được khởi tạo bằng chuỗi rỗng.

Ví dụ ô nhập tiêu đề

```jsx
<TextInput
  style={styles.input}
  value={title}
  onChangeText={setTitle}
  placeholder="Nhập tiêu đề"
/>
```

`value` là giá trị hiện tại của ô nhập.

`onChangeText` cập nhật state khi người dùng nhập chữ.

Ô nhập nội dung có thêm thuộc tính `multiline` để nhập nhiều dòng.

```jsx
<TextInput
  style={[styles.input, styles.multiline]}
  value={content}
  onChangeText={setContent}
  placeholder="Nhập nội dung ghi chú"
  multiline
/>
```

Trước khi lưu, em kiểm tra hai ô nhập.

```javascript
function handleSave() {
  if (!title.trim() || !content.trim()) {
    Alert.alert(
      'Thông báo',
      'Vui lòng nhập đầy đủ tiêu đề và nội dung.'
    );
    return;
  }

  onSave({
    title: title.trim(),
    content: content.trim(),
  });
}
```

`trim()` bỏ khoảng trắng ở đầu và cuối chuỗi.

Nếu người dùng bỏ trống hoặc chỉ nhập khoảng trắng, ứng dụng hiển thị thông báo và giữ ở màn hình nhập.

Nếu dữ liệu hợp lệ, hàm `onSave` gửi tiêu đề và nội dung về `App.js`.

## 5. Luồng chuyển màn hình

```text
Danh sách ghi chú
    |
    |-- Chọn ghi chú
    |       |
    |       v
    |   Chi tiết ghi chú
    |       |
    |       |-- Quay lại --> Danh sách
    |       |
    |       |-- Sửa --> Biểu mẫu
    |
    |-- Thêm ghi chú --> Biểu mẫu
                            |
                            |-- Lưu --> Danh sách
                            |
                            |-- Quay lại
```

Em quản lý màn hình bằng state `screen` trong `App.js`.

Dữ liệu được truyền xuống các màn hình qua props. Khi người dùng nhấn nút, màn hình con gọi hàm được truyền vào để cập nhật dữ liệu hoặc chuyển màn hình.

## 6. Đối chiếu với học liệu

### Bài mở đầu – RN00

Em dùng Expo để tạo và chạy dự án React Native.

Các file như `App.js`, `package.json` và `app.json` là những file chính trong dự án mẫu.

`App.js` chứa phần điều phối giao diện của bài.

### Bài 1 – RN01

Em áp dụng các kiến thức về component, props, bố cục và điều hướng.

Trong TH01, `NoteCard` là component tái sử dụng.

Ba màn hình được tách vào `src/screens/`.

Em dùng `Pressable` để xử lý thao tác nhấn và `TextInput` để nhận dữ liệu nhập.

### Bài 2 – RN02

Em dùng `useState` để quản lý danh sách ghi chú, màn hình hiện tại và id đang chọn.

Em chia giao diện thành các file riêng để dễ theo dõi khi sửa code.

TH01 chưa gọi REST API. Phần gọi API sẽ được thực hiện trong TH02.

## 7. Quá trình học với PLAI

### PC1 – Hiểu đề bài

Em xác định bài cần có ba màn hình gồm danh sách, chi tiết và nhập ghi chú.

Mỗi ghi chú có id, tiêu đề và nội dung.

Em chọn dùng `FlatList` để hiển thị danh sách và `useState` để quản lý dữ liệu.

### PC2 – Tìm cách giải quyết

Em chia ứng dụng thành ba màn hình và component `NoteCard`.

Em để `App.js` quản lý danh sách và truyền dữ liệu xuống các màn hình qua props.

Khi người dùng thêm hoặc sửa ghi chú, màn hình nhập gọi hàm `onSave` để cập nhật dữ liệu.

### PC3 – Hỗ trợ viết mã

Em hỏi PLAI về cách tách `NoteCard` thành file riêng và cách truyền `note`, `onPress` qua props.

Trong `NotesListScreen.js`, em gọi `NoteCard` bên trong `FlatList`.

```jsx
<NoteCard
  note={item}
  onPress={() => onSelect(item)}
/>
```

Em dùng `onSelect` để gửi ghi chú đã chọn về `App.js`.

### PC4 – Tìm và sửa lỗi

Em tập trung kiểm tra luồng mở chi tiết ghi chú.

Kết quả mong đợi là khi nhấn một thẻ, ứng dụng mở đúng tiêu đề và nội dung của thẻ đó.

Trong quá trình kiểm tra, em có thể thêm log vào `openDetail` để xem dữ liệu được truyền vào.

```javascript
function openDetail(note) {
  console.log('Ghi chú được chọn:', note);
  setSelectedId(note.id);
  setScreen('detail');
}
```

Kết quả thực tế và lỗi phát hiện sẽ được ghi lại sau khi kiểm tra trên thiết bị.

### PC5 – Tự kiểm thử

Em đối chiếu chức năng với các yêu cầu của TH01.

Các trường hợp cần thử gồm mở chi tiết, quay lại, thêm ghi chú, sửa ghi chú và nhập trống.

Em cũng kiểm tra việc chuyển qua lại giữa hai ghi chú để xem nội dung có bị nhầm không.

Kết quả từng trường hợp được ghi trong bảng kiểm thử bên dưới.

## 8. Cách chạy

Mở PowerShell tại thư mục dự án.

```powershell
cd D:\React-Native-Git\th01-notes
```

Cài thư viện

```powershell
npm install
```

Chạy Expo

```powershell
npx expo start
```

Sau khi Expo hiển thị mã QR

1. Mở Expo Go trên điện thoại.
2. Cho điện thoại và máy tính kết nối cùng Wi-Fi.
3. Quét mã QR để mở ứng dụng.
4. Giữ cửa sổ PowerShell đang chạy trong lúc thử ứng dụng.

## 9. Hình ảnh minh chứng

Ảnh sẽ được lưu trong thư mục `images/`.

```text
images/
├── danh-sach.png
├── chi-tiet.png
├── them-ghi-chu.png
├── sua-ghi-chu.png
└── thong-bao-nhap-trong.png
```

### Danh sách ghi chú
<img src="images/danh-sach.png" alt="Danh sách ghi chú" width="300" />

### Chi tiết ghi chú
<img src="images/chi-tiet.png" alt="Chi tiết ghi chú" width="300" />

### Thêm ghi chú
<img src="images/them-ghi-chu.png" alt="Biểu mẫu thêm ghi chú" width="300" />

### Sửa ghi chú
<img src="images/sua-ghi-chu.png" alt="Biểu mẫu sửa ghi chú" width="300" />

### Kiểm tra nhập trống
<img src="images/thong-bao-nhap-trong.png" alt="Thông báo nhập trống" width="300" />

## 10. Ghi chú sau bài thực hành

Qua việc viết bài này, em hiểu rõ hơn cách truyền dữ liệu từ `App.js` xuống các màn hình bằng props.

Em cũng biết cách dùng `useState` để cập nhật danh sách và chuyển màn hình.

Khi tách `NoteCard` ra file riêng, em có thể dùng cùng một component để hiển thị nhiều ghi chú.

Phần cần kiểm tra thêm trên thiết bị là thao tác chuyển màn hình liên tiếp và hiển thị ghi chú có nội dung dài.
