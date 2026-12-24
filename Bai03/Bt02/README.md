# Bài 03 - Bt02: ClipboardApp

## Thông tin bài tập

- Họ và tên: Võ Tiến Đạt
- Lớp: CĐ-CNTT18B
- MSSV: CDCNTT18B09
- Tên bài nộp: ClipboardApp
- Tên giao diện: TypeDeck
- Công nghệ: React Native, Expo Snack
- Thư viện sử dụng: expo-clipboard

**Link ứng dụng Expo:** [ClipboardApp](https://snack.expo.dev/@tiendatkh79/clipboardapp)

**GitHub:** https://github.com/datvokh79/React-Native

## 1. Giới thiệu ứng dụng

Trong bài tập này, em xây dựng ứng dụng sao chép văn bản bằng React Native, chạy thử trên điện thoại Android thông qua Expo Go.

Thay vì sử dụng giao diện nhập văn bản và các nút bấm thông thường, em lấy ý tưởng từ máy đánh chữ cơ học để thiết kế giao diện TypeDeck.

Giao diện sử dụng tông màu nâu espresso, màu đồng và màu giấy kem. Các phím chữ được thiết kế dạng tròn, có viền và hiệu ứng nhấn để tạo cảm giác giống bàn phím máy đánh chữ.

Ứng dụng có các chức năng:

- Nhập văn bản bằng bàn phím điện thoại.
- Nhập văn bản bằng bàn phím trên giao diện.
- Sao chép văn bản vào Clipboard.
- Dán văn bản từ Clipboard.
- Xóa nội dung sau khi xác nhận.
- Hiển thị số lượng ký tự.
- Chuyển đổi chữ hoa và chữ thường.
- Xóa từng ký tự, thêm dấu cách và xuống dòng.
- Ẩn bàn phím điện thoại sau khi sao chép.

## 2. Giao diện ứng dụng

![Giao diện TypeDeck](HinhAnh/GiaoDien.png)

Giao diện được chia thành các phần:

- Phần đầu: Hiển thị logo, tên TypeDeck và dòng mô tả.
- Bản thảo: Khu vực nhập văn bản và đếm ký tự.
- Cụm phím chức năng: Sao chép, Dán và Xóa.
- Bàn phím máy đánh chữ: Các phím chữ cái và phím điều khiển.
- Nội dung đã dán: Hiển thị văn bản lấy từ Clipboard.

## 3. Các thư viện và component sử dụng

### 3.1. Import thư viện

```javascript
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Keyboard,
  Alert,
  StatusBar,
  SafeAreaView,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';
```

`useState` được sử dụng để lưu và cập nhật dữ liệu khi người dùng nhập hoặc thao tác trên ứng dụng.

Thư viện `expo-clipboard` giúp ứng dụng thực hiện việc sao chép và đọc văn bản từ bộ nhớ tạm của thiết bị.

Các component và API được sử dụng:

| Thành phần | Công dụng |
|---|---|
| View | Chia bố cục, nhóm các thành phần giao diện. |
| Text | Hiển thị tiêu đề, nội dung và nhãn nút. |
| TextInput | Cho phép người dùng nhập văn bản. |
| Pressable | Tạo nút bấm và xử lý thao tác nhấn. |
| ScrollView | Cho phép cuộn giao diện khi nội dung dài. |
| SafeAreaView | Hạn chế nội dung bị che bởi các vùng hệ thống. |
| StatusBar | Điều chỉnh cách hiển thị thanh trạng thái. |
| StyleSheet | Khai báo định dạng giao diện. |
| Keyboard | Ẩn bàn phím điện thoại. |
| Alert | Hiển thị thông báo và hộp thoại xác nhận. |
| Clipboard | Sao chép và đọc văn bản từ bộ nhớ tạm. |

## 4. Xây dựng bảng màu giao diện

Em khai báo một bảng màu riêng để các thành phần trong ứng dụng có sự thống nhất.

```javascript
const BangMau = {
  nen: '#241B18',
  thanMay: '#49342C',
  vienMay: '#80634D',
  dong: '#B78A51',
  giay: '#F4E8D1',
  muc: '#38271E',
  doGach: '#A83D32',
  bong: '#17110F',
  chuPhu: '#C4AB90',
};
```

Ý nghĩa của từng màu:

| Biến | Vị trí sử dụng |
|---|---|
| `nen` | Nền chính của ứng dụng. |
| `thanMay` | Phần thân máy đánh chữ. |
| `vienMay` | Viền khung máy và đường phân cách. |
| `dong` | Viền phím, logo và các chi tiết bằng đồng. |
| `giay` | Tờ giấy nhập văn bản và mặt phím. |
| `muc` | Màu chữ trên nền sáng. |
| `doGach` | Nút xóa văn bản. |
| `bong` | Đế phím và phần tạo chiều sâu. |
| `chuPhu` | Dòng mô tả phụ. |

Ví dụ sử dụng bảng màu:

```javascript
ungDung: {
  flex: 1,
  backgroundColor: BangMau.nen,
},
```

Khi thay đổi giá trị trong `BangMau`, những thành phần sử dụng màu đó sẽ thay đổi theo mà không cần sửa từng vị trí.

![Màu sắc giao diện](HinhAnh/GiaoDien.png)

## 5. Quản lý dữ liệu bằng useState

Trong component `App`, em khai báo các trạng thái sau:

```javascript
const [noiDung, setNoiDung] = useState('');
const [noiDungDan, setNoiDungDan] = useState('');
const [chuHoa, setChuHoa] = useState(false);
const [daSaoChep, setDaSaoChep] = useState(false);
```

- `noiDung`: Lưu văn bản đang nhập trong bản thảo.
- `noiDungDan`: Lưu văn bản đọc được từ Clipboard.
- `chuHoa`: Xác định bàn phím đang sử dụng chữ hoa hay chữ thường.
- `daSaoChep`: Xác định văn bản hiện tại đã được sao chép hay chưa.

Khi một trạng thái thay đổi, React Native sẽ cập nhật lại giao diện tương ứng.

Ví dụ khi sao chép thành công, `daSaoChep` chuyển thành `true` và dòng thông báo đã sao chép được hiển thị.

## 6. Component nhập văn bản

### 6.1. TextInput

```jsx
<TextInput
  style={styles.oNhap}
  placeholder="Nhập văn bản tại đây..."
  placeholderTextColor="#927C65"
  multiline
  value={noiDung}
  onChangeText={capNhatNoiDung}
  textAlignVertical="top"
  selectionColor="#B78A5170"
/>
```

Các thuộc tính sử dụng:

- `style`: Áp dụng định dạng cho ô nhập.
- `placeholder`: Hiển thị nội dung hướng dẫn khi ô trống.
- `placeholderTextColor`: Thay đổi màu chữ hướng dẫn.
- `multiline`: Cho phép nhập nhiều dòng.
- `value`: Liên kết ô nhập với trạng thái `noiDung`.
- `onChangeText`: Gọi hàm khi văn bản thay đổi.
- `textAlignVertical`: Căn chữ lên phía trên.
- `selectionColor`: Thay đổi màu vùng chọn văn bản.

Hàm cập nhật nội dung:

```javascript
const capNhatNoiDung = (vanBan) => {
  setNoiDung(vanBan);
  setDaSaoChep(false);
};
```

Khi người dùng nhập chữ, nội dung mới được lưu vào `noiDung`. Trạng thái đã sao chép được đặt lại thành `false` vì bản thảo đã thay đổi.

### 6.2. Định dạng ô nhập

```javascript
oNhap: {
  minHeight: 110,
  maxHeight: 220,
  fontSize: 16,
  lineHeight: 24,
  color: BangMau.muc,
  fontFamily: 'monospace',
  padding: 0,
},
```

Em sử dụng font `monospace` để tạo cảm giác chữ được in bằng máy đánh chữ. Chiều cao tối thiểu và tối đa giúp khu vực nhập không chiếm quá nhiều diện tích màn hình.

![Nhập văn bản](HinhAnh/NhapVanBan.png)

## 7. Chức năng đếm ký tự

```javascript
const soKyTu = Array.from(noiDung).length;
```

`Array.from()` chuyển chuỗi thành một mảng các điểm mã Unicode, sau đó sử dụng `length` để đếm số phần tử. Cách này xử lý tốt hơn một số ký tự Unicode so với việc sử dụng trực tiếp `noiDung.length`.

Hiển thị số ký tự:

```jsx
<Text style={styles.demKyTu}>
  {soKyTu} ký tự
</Text>
```

Mỗi khi nhập, xóa hoặc dán văn bản vào bản thảo, số ký tự sẽ được tính lại.

Ví dụ:

- `Xin chào`: 8 ký tự.
- `React Native`: 12 ký tự.

Dấu cách cũng được tính vào số lượng ký tự.

## 8. Component phím chức năng

Để không phải viết lại giao diện cho từng nút, em tạo component `PhimChucNang` dùng chung cho ba chức năng Sao chép, Dán và Xóa.

```jsx
function PhimChucNang({
  ten,
  bieuTuong,
  onPress,
  loai = 'thuong',
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.deChucNang,
        pressed && styles.dePhimNhan,
      ]}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.matChucNang,
            loai === 'saoChep' && styles.phimSaoChep,
            loai === 'xoa' && styles.phimXoa,
            pressed && styles.matPhimNhan,
          ]}
        >
          <Text
            style={[
              styles.bieuTuongChucNang,
              loai === 'xoa' && styles.chuTrang,
            ]}
          >
            {bieuTuong}
          </Text>

          <Text
            style={[
              styles.tenChucNang,
              loai === 'xoa' && styles.chuTrang,
            ]}
          >
            {ten}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
```

Component nhận các props:

| Props | Ý nghĩa |
|---|---|
| `ten` | Tên hiển thị trên nút. |
| `bieuTuong` | Ký hiệu đại diện cho chức năng. |
| `onPress` | Hàm được gọi khi nhấn nút. |
| `loai` | Xác định kiểu màu của nút. |

`Pressable` cung cấp trạng thái `pressed`. Khi người dùng nhấn, giao diện nút được dịch xuống và giảm độ đậm để tạo hiệu ứng giống phím cơ học.

```javascript
dePhimNhan: {
  transform: [{ translateY: 2 }],
  paddingBottom: 2,
},

matPhimNhan: {
  opacity: 0.78,
},
```

Cách sử dụng component:

```jsx
<PhimChucNang
  ten="Sao chép"
  bieuTuong="▣"
  loai="saoChep"
  onPress={saoChepVanBan}
/>

<PhimChucNang
  ten="Dán"
  bieuTuong="▤"
  onPress={danVanBan}
/>

<PhimChucNang
  ten="Xóa"
  bieuTuong="×"
  loai="xoa"
  onPress={xoaNoiDung}
/>
```

Cả ba nút sử dụng chung một component nhưng có nội dung, màu sắc và hàm xử lý khác nhau.

![Ba phím chức năng](HinhAnh/GiaoDien.png)

## 9. Chức năng sao chép văn bản

```javascript
const saoChepVanBan = async () => {
  if (noiDung.trim() === '') {
    Alert.alert(
      'Chưa có nội dung',
      'Vui lòng nhập văn bản trước khi sao chép.'
    );
    return;
  }

  try {
    await Clipboard.setStringAsync(noiDung);

    Keyboard.dismiss();
    setDaSaoChep(true);
  } catch (loi) {
    Alert.alert(
      'Lỗi sao chép',
      'Không thể sao chép văn bản. Vui lòng thử lại.'
    );
  }
};
```

Cách hoạt động:

1. Kiểm tra bản thảo có nội dung hay không.
2. Sử dụng `trim()` để kiểm tra trường hợp chỉ nhập khoảng trắng.
3. Nếu không có nội dung, hiển thị thông báo và dừng hàm bằng `return`.
4. Nếu có nội dung, gọi `Clipboard.setStringAsync()` để sao chép.
5. Gọi `Keyboard.dismiss()` để ẩn bàn phím điện thoại.
6. Cập nhật trạng thái `daSaoChep` thành `true`.

`async` và `await` được sử dụng vì thao tác với Clipboard là bất đồng bộ.

`try...catch` giúp xử lý khi quá trình sao chép gặp lỗi.

Dòng trạng thái trên giao diện:

```jsx
<Text style={styles.trangThai}>
  {daSaoChep ? '✓ Đã sao chép' : ''}
</Text>
```

Khi sao chép thành công, dòng `✓ Đã sao chép` xuất hiện trên tờ giấy.

![Kết quả sao chép](HinhAnh/SaoChep.png)

## 10. Chức năng dán văn bản

```javascript
const danVanBan = async () => {
  try {
    const vanBan = await Clipboard.getStringAsync();

    if (!vanBan || vanBan.trim() === '') {
      Alert.alert(
        'Không đọc được văn bản',
        'Hãy sao chép một đoạn chữ rồi thử dán lại.'
      );
      return;
    }

    setNoiDungDan(vanBan);
    setNoiDung(vanBan);

    setDaSaoChep(false);
    Keyboard.dismiss();

    Alert.alert('Thành công', 'Đã dán văn bản!');
  } catch (loi) {
    Alert.alert('Lỗi dán', String(loi));
  }
};
```

Khác với chức năng sao chép, chức năng dán sử dụng `Clipboard.getStringAsync()` để đọc văn bản đang có trong bộ nhớ tạm.

Sau khi đọc được nội dung:

- `setNoiDungDan(vanBan)` cập nhật khu vực nội dung đã dán.
- `setNoiDung(vanBan)` đưa văn bản vào ô bản thảo.
- `setDaSaoChep(false)` xóa trạng thái đã sao chép trước đó.
- `Keyboard.dismiss()` ẩn bàn phím.
- `Alert.alert()` thông báo dán thành công.

Nếu Clipboard không có văn bản hoặc ứng dụng không đọc được nội dung, ứng dụng sẽ hiển thị thông báo.

### Component hiển thị nội dung đã dán

```jsx
<View style={styles.giayDaDan}>
  <Text style={styles.nhanBanThao}>
    02 / NỘI DUNG ĐÃ DÁN
  </Text>

  <View style={styles.duongKe} />

  <Text
    style={[
      styles.noiDungDaDan,
      !noiDungDan && styles.noiDungTrong,
    ]}
    selectable
  >
    {noiDungDan || 'Chưa có văn bản được dán.'}
  </Text>
</View>
```

Thuộc tính `selectable` cho phép người dùng chọn văn bản đang hiển thị.

Khi chưa dán, khu vực này hiển thị dòng hướng dẫn với màu chữ nhạt và kiểu chữ nghiêng. Khi dán thành công, dòng hướng dẫn được thay bằng nội dung thực tế.

![Kết quả dán văn bản](HinhAnh/DanVanBan.png)

## 11. Chức năng xóa văn bản

Khi nhấn nút Xóa, ứng dụng không xóa ngay mà hiển thị hộp thoại xác nhận để tránh mất nội dung do nhấn nhầm.

```javascript
const xoaNoiDung = () => {
  if (noiDung === '' && noiDungDan === '') {
    Alert.alert(
      'Thông báo',
      'Không có nội dung để xóa.'
    );
    return;
  }

  Alert.alert(
    'Xóa văn bản',
    'Bạn có muốn xóa bản thảo và nội dung đã dán không?',
    [
      {
        text: 'Hủy',
        style: 'cancel',
      },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => {
          setNoiDung('');
          setNoiDungDan('');
          setDaSaoChep(false);
          setChuHoa(false);
          Keyboard.dismiss();
        },
      },
    ]
  );
};
```

Nếu chọn Hủy, nội dung hiện tại được giữ nguyên.

Nếu chọn Xóa, ứng dụng sẽ:

- Xóa bản thảo.
- Xóa nội dung hiển thị ở khu vực đã dán.
- Đặt lại trạng thái sao chép.
- Chuyển bàn phím về chữ thường.
- Ẩn bàn phím điện thoại.

Số ký tự tự động trở về 0 do trạng thái `noiDung` đã trở thành chuỗi rỗng.

Chức năng này chỉ xóa dữ liệu trên giao diện ứng dụng, không xóa bộ nhớ Clipboard của hệ điều hành.

![Hộp thoại xác nhận xóa](HinhAnh/XoaVanBan.png)

## 12. Component bàn phím máy đánh chữ

Ngoài bàn phím điện thoại, em xây dựng thêm bàn phím trên giao diện để phù hợp với ý tưởng máy đánh chữ.

### 12.1. Khai báo các hàng phím

```javascript
const HangPhim = [
  'QWERTYUIOP',
  'ASDFGHJKL',
  'ZXCVBNM',
];
```

Dữ liệu được chia thành ba hàng theo bố cục QWERTY.

### 12.2. Component PhimTron

```jsx
function PhimTron({
  kyTu,
  onPress,
  phimDacBiet = false,
  dangBat = false,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={kyTu}
      onPress={onPress}
      style={({ pressed }) => [
        styles.dePhim,
        pressed && styles.dePhimNhan,
      ]}
    >
      {({ pressed }) => (
        <View style={styles.vienPhim}>
          <View
            style={[
              styles.matPhim,
              phimDacBiet && styles.matPhimDacBiet,
              dangBat && styles.matPhimDangBat,
              pressed && styles.matPhimNhan,
            ]}
          >
            <Text
              style={[
                styles.chuPhim,
                dangBat && styles.chuPhimBat,
              ]}
            >
              {kyTu}
            </Text>
          </View>
        </View>
      )}
    </Pressable>
  );
}
```

Mỗi phím được chia thành ba lớp:

- `dePhim`: Phần đế tối màu.
- `vienPhim`: Phần viền màu đồng.
- `matPhim`: Phần mặt phím màu giấy kem.

Các lớp kết hợp với `borderRadius` tạo thành phím tròn có chiều sâu.

Component nhận ký tự và hàm xử lý thông qua props nên có thể tái sử dụng cho nhiều phím khác nhau.

### 12.3. Định dạng phím tròn

```javascript
dePhim: {
  width: '9%',
  maxWidth: 38,
  backgroundColor: BangMau.bong,
  borderRadius: 30,
  padding: 2,
  paddingBottom: 4,
},

vienPhim: {
  aspectRatio: 1,
  borderRadius: 30,
  backgroundColor: BangMau.dong,
  padding: 2,
},

matPhim: {
  flex: 1,
  backgroundColor: BangMau.giay,
  borderRadius: 30,
  alignItems: 'center',
  justifyContent: 'center',
  borderWidth: 1,
  borderColor: '#C7AE88',
},
```

`aspectRatio: 1` giúp chiều rộng và chiều cao của vùng viền bằng nhau.

`alignItems` và `justifyContent` giúp ký tự nằm giữa phím.

`paddingBottom` của phần đế tạo cảm giác phím nổi lên khỏi thân máy.

### 12.4. Tạo bàn phím bằng map()

```jsx
{HangPhim.map((hang, viTri) => (
  <View
    key={viTri}
    style={styles.hangPhim}
  >
    {hang.split('').map((kyTu) => (
      <PhimTron
        key={kyTu}
        kyTu={
          chuHoa
            ? kyTu
            : kyTu.toLowerCase()
        }
        onPress={() => goPhim(kyTu)}
      />
    ))}
  </View>
))}
```

`map()` đầu tiên duyệt qua từng hàng phím.

`split('')` tách chuỗi của mỗi hàng thành các ký tự riêng lẻ.

`map()` thứ hai tạo một component `PhimTron` cho từng ký tự.

Nhờ đó, em không cần viết thủ công từng nút chữ cái trên bàn phím.

### 12.5. Xử lý khi nhấn phím chữ

```javascript
const goPhim = (kyTu) => {
  const kyTuMoi = chuHoa
    ? kyTu.toUpperCase()
    : kyTu.toLowerCase();

  setNoiDung((cu) => cu + kyTuMoi);
  setDaSaoChep(false);
};
```

Nếu `chuHoa` bằng `true`, ký tự được chuyển thành chữ hoa. Ngược lại, ký tự được chuyển thành chữ thường.

Hàm `setNoiDung()` lấy nội dung trước đó và nối thêm ký tự vừa nhấn vào cuối bản thảo.

![Bàn phím máy đánh chữ](HinhAnh/BanPhim.png)

## 13. Các phím điều khiển

### 13.1. Phím Shift

```jsx
<Pressable
  accessibilityLabel="Chuyển chữ hoa"
  onPress={() => setChuHoa(!chuHoa)}
  style={[
    styles.phimDai,
    chuHoa && styles.phimDangBat,
  ]}
>
  <Text style={styles.chuPhimDai}>
    Shift
  </Text>
</Pressable>
```

Khi nhấn Shift, trạng thái `chuHoa` được đảo ngược.

Nếu đang ở chữ thường thì chuyển sang chữ hoa và ngược lại.

```javascript
phimDangBat: {
  backgroundColor: '#E4C28E',
},
```

Màu nền của phím Shift thay đổi khi chế độ chữ hoa được bật để người dùng dễ nhận biết.

### 13.2. Phím dấu cách

```javascript
const themDauCach = () => {
  setNoiDung((cu) => cu + ' ');
  setDaSaoChep(false);
};
```

Khi nhấn phím Dấu cách, một khoảng trắng được thêm vào cuối bản thảo.

### 13.3. Phím xóa một ký tự

```javascript
const xoaMotKyTu = () => {
  setNoiDung((cu) =>
    Array.from(cu).slice(0, -1).join('')
  );
  setDaSaoChep(false);
};
```

- `Array.from()` chuyển chuỗi thành mảng.
- `slice(0, -1)` lấy các phần tử trừ phần tử cuối.
- `join('')` ghép các phần tử còn lại thành chuỗi.

Phím `⌫` chỉ xóa ký tự cuối cùng, khác với nút Xóa có chức năng xóa toàn bộ bản thảo và nội dung đã dán.

### 13.4. Phím xuống dòng

```javascript
const xuongDong = () => {
  setNoiDung((cu) => cu + '\n');
  setDaSaoChep(false);
};
```

Ký tự `\n` được sử dụng để thêm một dòng mới vào bản thảo.

Các phím điều khiển được gọi trong giao diện:

```jsx
<PhimTron
  kyTu="⌫"
  phimDacBiet
  onPress={xoaMotKyTu}
/>

<PhimTron
  kyTu="↵"
  phimDacBiet
  onPress={xuongDong}
/>
```

## 14. Bố cục và định dạng giao diện

### 14.1. SafeAreaView và ScrollView

```jsx
<SafeAreaView style={styles.ungDung}>
  <StatusBar
    barStyle="light-content"
    backgroundColor={BangMau.nen}
  />

  <ScrollView
    contentContainerStyle={styles.noiDungTrang}
    keyboardShouldPersistTaps="handled"
    showsVerticalScrollIndicator={false}
  >
    {/* Các thành phần giao diện */}
  </ScrollView>
</SafeAreaView>
```

`SafeAreaView` được sử dụng làm vùng chứa chính.

`StatusBar` điều chỉnh màu chữ và màu nền thanh trạng thái trên Android.

`ScrollView` giúp người dùng cuộn xuống bàn phím máy đánh chữ và khu vực nội dung đã dán.

`keyboardShouldPersistTaps="handled"` giúp các nút đã xử lý thao tác nhấn có thể nhận thao tác khi bàn phím điện thoại đang mở.

`showsVerticalScrollIndicator={false}` ẩn thanh cuộn dọc để giao diện gọn hơn.

### 14.2. Sắp xếp các thành phần bằng Flexbox

```javascript
hangChucNang: {
  flexDirection: 'row',
  gap: 8,
},

deChucNang: {
  flex: 1,
  backgroundColor: BangMau.bong,
  borderRadius: 12,
  padding: 3,
  paddingBottom: 6,
},
```

`flexDirection: 'row'` sắp xếp ba nút chức năng theo hàng ngang.

`flex: 1` giúp các nút chia đều phần không gian còn lại.

`gap: 8` tạo khoảng cách giữa các nút.

### 14.3. Tạo hình dáng thân máy

```javascript
khungMay: {
  backgroundColor: BangMau.thanMay,
  borderRadius: 22,
  borderWidth: 2,
  borderColor: BangMau.vienMay,
  padding: 10,
  elevation: 6,
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.35,
  shadowRadius: 6,
},
```

Em sử dụng `borderRadius` để bo góc, `borderWidth` và `borderColor` để tạo viền.

`elevation` hỗ trợ tạo bóng trên Android. Các thuộc tính `shadow` bổ sung hiệu ứng bóng trên những nền tảng hỗ trợ.

Nhờ đó, phần thân máy nổi bật hơn so với nền ứng dụng.

## 15. Kết quả thực hiện

Sau khi hoàn thành, ứng dụng có thể nhập văn bản, sao chép, dán, xóa và đếm ký tự. Ngoài ra, bàn phím mô phỏng máy đánh chữ giúp giao diện có thêm tính tương tác.

Qua bài tập này, em hiểu rõ hơn cách sử dụng `useState`, truyền props giữa các component, tái sử dụng component và xử lý sự kiện trong React Native.

Em cũng thực hành được cách sử dụng thư viện `expo-clipboard` để trao đổi văn bản với bộ nhớ tạm của thiết bị và sử dụng `StyleSheet` để xây dựng giao diện riêng cho ứng dụng.
