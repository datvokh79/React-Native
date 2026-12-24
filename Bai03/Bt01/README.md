# Bt01 - AllertApp

## Thông tin sinh viên

- Họ và tên: Võ Tiến Đạt
- Lớp: CĐ-CNTT18B
- Mã sinh viên: CDCNTT18B09
- Môn học: Lập trình ứng dụng di động
- Bài thực hành: Bt01
- Tên bài nộp: AllertApp
- Tên giao diện ứng dụng: FIT CHECK - Tủ đồ cá nhân

## 1. Link ứng dụng

- Expo Snack: [Mở ứng dụng AllertApp](https://snack.expo.dev/@tiendatkh79/allertapp)
- GitHub: https://github.com/datvokh79/React-Native

## 2. Nội dung bài thực hành

Trong bài thực hành này, em xây dựng ứng dụng React Native với chủ đề tủ đồ cá nhân, có tên giao diện là FIT CHECK.

Thay vì chỉ tạo một nút bấm để hiển thị thông báo Alert, em kết hợp Alert vào các thao tác lưu, xóa và thoát ứng dụng để người dùng có thể tương tác với giao diện.

Ứng dụng cho phép người dùng chọn các món đồ như áo khoác, áo thun, quần và giày. Khi thay đổi lựa chọn, hình ảnh trên bảng phối đồ cũng được cập nhật theo.

Người dùng có thể đặt tên cho bộ trang phục, lưu thông tin trong phiên sử dụng, xóa dữ liệu hoặc kết thúc phiên sử dụng.

## 3. Ý tưởng thiết kế giao diện

Em chọn phong cách giao diện tối giản, lấy cảm hứng từ các ứng dụng quản lý trang phục.

Màu sắc chính gồm:
- Màu kem: làm nền giao diện.
- Màu đen: sử dụng cho tiêu đề, nút lưu và danh mục đang chọn.
- Màu xanh nhạt: dùng làm điểm nhấn cho logo.
- Màu xám: sử dụng cho đường viền và nội dung phụ.

Bảng xem trước trang phục được chia thành 2 cột để phù hợp với màn hình điện thoại.

Hình ảnh được lưu trực tiếp trong thư mục assets, giúp ứng dụng không phải tải ảnh từ các đường dẫn bên ngoài khi hiển thị.

## 4. Giao diện chính

![Giao diện chính](./images/giao-dien-chinh.png)

Giao diện chính gồm các phần:

- Tên ứng dụng FIT CHECK và logo FC.
- Tên bộ trang phục hiện tại.
- Trạng thái lưu thông tin.
- Bảng xem trước 4 món đồ.
- Danh mục lựa chọn trang phục.
- Danh sách món đồ theo danh mục.
- Ô nhập tên bộ trang phục.
- Các nút lưu, xóa dữ liệu và thoát.

## 5. Các component sử dụng trong bài

### 5.1. Import component

```javascript
import React, { useState } from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Platform
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
```

Trong đoạn code trên, em import các component và chức năng cần sử dụng từ React và React Native.

| Thành phần | Công dụng trong bài |
|---|---|
| View | Chia bố cục và nhóm các thành phần giao diện |
| Text | Hiển thị tiêu đề, tên món đồ và thông báo |
| Image | Hiển thị hình ảnh trang phục |
| ScrollView | Cho phép cuộn khi nội dung dài hơn màn hình |
| TextInput | Nhập tên bộ trang phục |
| TouchableOpacity | Tạo các nút bấm có thể tương tác |
| Alert | Hiển thị hộp thoại thông báo và xác nhận |
| StyleSheet | Định dạng giao diện |
| StatusBar | Điều chỉnh thanh trạng thái |
| SafeAreaView | Hỗ trợ bố trí nội dung trong vùng an toàn |
| Platform | Kiểm tra hệ điều hành đang chạy |
| Ionicons | Hiển thị biểu tượng trên các nút |
| useState | Quản lý dữ liệu thay đổi trong ứng dụng |

## 6. Khai báo dữ liệu tủ đồ

```javascript
const tuDo = [
  {
    id: 'khoac',
    ten: 'Áo khoác',
    monDo: [
      {
        ten: 'Áo khoác xám',
        anh: require('./assets/ao-khoac-01.jpg')
      },
      {
        ten: 'Bomber đen',
        anh: require('./assets/ao-khoac-02.jpg')
      }
    ]
  },
  {
    id: 'thun',
    ten: 'Áo thun',
    monDo: [
      {
        ten: 'Áo thun trắng',
        anh: require('./assets/ao-thun-01.jpg')
      },
      {
        ten: 'Áo thun đen',
        anh: require('./assets/ao-thun-02.jpg')
      }
    ]
  },
  {
    id: 'quan',
    ten: 'Quần',
    monDo: [
      {
        ten: 'Quần baggy đen',
        anh: require('./assets/quan-01.jpg')
      },
      {
        ten: 'Quần jean xanh',
        anh: require('./assets/quan-02.jpg')
      }
    ]
  },
  {
    id: 'giay',
    ten: 'Giày',
    monDo: [
      {
        ten: 'Sneaker xám',
        anh: require('./assets/giay-01.jpg')
      },
      {
        ten: 'Sneaker trắng',
        anh: require('./assets/giay-02.jpg')
      }
    ]
  }
];
```

### Giải thích

Biến `tuDo` là một mảng chứa 4 danh mục trang phục.

Mỗi danh mục có:

- `id`: mã dùng để phân biệt danh mục.
- `ten`: tên danh mục hiển thị trên giao diện.
- `monDo`: danh sách các món đồ thuộc danh mục.

Mỗi món đồ gồm tên và hình ảnh tương ứng.

Hàm `require()` được sử dụng để lấy ảnh từ thư mục assets trong dự án.

Em sử dụng dữ liệu dạng mảng để có thể hiển thị danh mục bằng hàm `map()` mà không cần viết lại từng thẻ giao diện riêng lẻ.

## 7. Quản lý trạng thái bằng useState

```javascript
const taoBoDo = () => ({
  khoac: 0,
  thun: 0,
  quan: 0,
  giay: 0
});
```

```javascript
const [tenBoDo, setTenBoDo] = useState('Phố bụi');
const [luaChon, setLuaChon] = useState(taoBoDo);
const [danhMuc, setDanhMuc] = useState('khoac');
const [banDaLuu, setBanDaLuu] = useState(null);
const [daThoat, setDaThoat] = useState(false);

const [thongBao, setThongBao] = useState(
  'Sẵn sàng phối trang phục'
);
```

### Giải thích

`useState` giúp lưu và cập nhật dữ liệu khi người dùng thao tác.

- `tenBoDo`: lưu tên bộ trang phục hiện tại.
- `luaChon`: lưu vị trí món đồ đang chọn trong từng danh mục.
- `danhMuc`: xác định danh mục đang được mở.
- `banDaLuu`: lưu bản sao tên và lựa chọn trang phục khi nhấn lưu.
- `daThoat`: kiểm tra người dùng đã kết thúc phiên sử dụng hay chưa.
- `thongBao`: hiển thị kết quả của thao tác gần nhất.

Trong hàm `taoBoDo()`, giá trị 0 tương ứng với món đồ đầu tiên của mỗi danh mục.

Khi người dùng chọn món đồ khác, state thay đổi và React Native sẽ cập nhật lại giao diện.

## 8. Hiển thị hình ảnh bằng Image

```jsx
<Image
  source={muc.monDo[luaChon[muc.id]].anh}
  style={s.anhTrangPhuc}
  resizeMode="contain"
/>
```

```javascript
anhTrangPhuc: {
  width: '100%',
  height: 150,
  backgroundColor: mau.nenAnh
}
```

### Giải thích

Component `Image` dùng để hiển thị hình ảnh của món đồ đang được chọn.

- `source`: lấy ảnh theo danh mục và vị trí món đồ.
- `style`: áp dụng kích thước và màu nền.
- `resizeMode="contain"`: giữ đúng tỷ lệ ảnh và hiển thị toàn bộ ảnh trong khung.

Ban đầu, khi thử trên điện thoại, phần hiển thị ảnh chưa phù hợp với kích thước màn hình. Em điều chỉnh chiều cao cố định và sử dụng chế độ contain để hạn chế ảnh bị cắt hoặc hiển thị quá dài.

Đối với ảnh trong danh sách lựa chọn:

```jsx
<Image
  source={mon.anh}
  style={s.anhLuaChon}
  resizeMode="contain"
/>
```

```javascript
anhLuaChon: {
  width: '100%',
  height: 130,
  backgroundColor: mau.nenAnh
}
```

Ảnh xem trước có chiều cao 150, còn ảnh lựa chọn có chiều cao 130 để bố cục gọn hơn trên mobile.

## 9. Chia bố cục bằng View và StyleSheet

```jsx
<View style={s.bangPhoi}>
  {[0, 2].map((batDau) => (
    <View key={batDau} style={s.hangAnh}>
      {tuDo.slice(batDau, batDau + 2).map((muc, i) => (
        <View
          key={muc.id}
          style={[
            s.oAnh,
            danhMuc === muc.id && s.oAnhDangChon
          ]}
        >
          <Image
            source={muc.monDo[luaChon[muc.id]].anh}
            style={s.anhTrangPhuc}
            resizeMode="contain"
          />

          <View style={s.nhanSo}>
            <Text style={s.chuSo}>
              0{batDau + i + 1}
            </Text>
          </View>

          <Text style={s.tenMonDo}>
            {muc.ten}
          </Text>
        </View>
      ))}
    </View>
  ))}
</View>
```

```javascript
hangAnh: {
  flexDirection: 'row',
  alignItems: 'stretch',
  gap: 10
},

oAnh: {
  flex: 1,
  minWidth: 0,
  backgroundColor: '#F7F5EF',
  borderRadius: 12,
  marginBottom: 10,
  overflow: 'hidden',
  borderWidth: 2,
  borderColor: 'transparent'
},

oAnhDangChon: {
  borderColor: mau.den
}
```

### Giải thích

`View` được sử dụng để nhóm các thẻ trang phục.

Hàm `slice()` chia 4 danh mục thành 2 nhóm, mỗi nhóm có 2 món đồ.

Thuộc tính `flexDirection: 'row'` giúp các thẻ nằm ngang.

`flex: 1` giúp hai thẻ chia đều chiều rộng trong hàng.

Khi danh mục đang được chọn, thẻ tương ứng được thêm style `oAnhDangChon` để đổi màu đường viền sang màu đen.

Kết quả là bảng phối đồ có bố cục 2 hàng, 2 cột.

## 10. Chọn danh mục và thay đổi trang phục

```javascript
const mucHienTai = tuDo.find(
  (muc) => muc.id === danhMuc
);
```

```jsx
{tuDo.map((muc) => (
  <TouchableOpacity
    key={muc.id}
    style={[
      s.nutDanhMuc,
      danhMuc === muc.id && s.danhMucChon
    ]}
    onPress={() => setDanhMuc(muc.id)}
  >
    <Text
      style={[
        s.chuDanhMuc,
        danhMuc === muc.id && s.chuDanhMucChon
      ]}
    >
      {muc.ten}
    </Text>
  </TouchableOpacity>
))}
```

### Giải thích

Hàm `map()` duyệt qua mảng tủ đồ để tạo các nút danh mục.

Khi nhấn vào một nút, `setDanhMuc()` cập nhật danh mục hiện tại.

Hàm `find()` tìm đối tượng danh mục tương ứng để hiển thị đúng các món đồ.

Style của nút đang chọn thay đổi sang nền đen, chữ trắng để phân biệt với các nút còn lại.

```javascript
danhMucChon: {
  backgroundColor: mau.den,
  borderColor: mau.den
},

chuDanhMucChon: {
  color: mau.trang
}
```

### Xử lý khi chọn một món đồ

```javascript
const chonMonDo = (chiSo) => {
  setLuaChon((cu) => ({
    ...cu,
    [danhMuc]: chiSo
  }));

  setThongBao('Đã cập nhật trang phục');
};
```

Hàm `chonMonDo()` nhận chỉ số của món đồ được nhấn.

Cú pháp `...cu` sao chép các lựa chọn hiện tại, sau đó chỉ cập nhật danh mục đang thao tác.

Ví dụ, khi đổi áo khoác từ mẫu 01 sang mẫu 02 thì quần và giày vẫn giữ nguyên.

Sau khi cập nhật state, ảnh trên bảng phối đồ sẽ thay đổi theo.

### Hình ảnh sau khi chọn trang phục

![Chọn trang phục](./images/chon-trang-phuc.png)

## 11. Nhập tên bộ trang phục bằng TextInput

```jsx
<TextInput
  value={tenBoDo}
  onChangeText={(giaTri) => {
    setTenBoDo(giaTri);
    setThongBao('Đã chỉnh sửa tên bộ trang phục');
  }}
  style={s.oNhap}
  placeholder="Ví dụ: Phố bụi"
  placeholderTextColor="#92928C"
  maxLength={40}
/>
```

### Giải thích

`TextInput` cho phép người dùng nhập hoặc chỉnh sửa tên bộ trang phục.

- `value`: liên kết nội dung ô nhập với state `tenBoDo`.
- `onChangeText`: cập nhật dữ liệu khi người dùng nhập chữ.
- `placeholder`: hiển thị gợi ý khi ô nhập trống.
- `maxLength`: giới hạn tên bộ đồ tối đa 40 ký tự.

Tên bộ trang phục phía trên bảng phối đồ cũng thay đổi theo nội dung người dùng nhập.

## 12. Kiểm tra trạng thái lưu

```javascript
const coThayDoi =
  banDaLuu === null ||
  banDaLuu.ten !== tenBoDo.trim() ||
  tuDo.some(
    (muc) =>
      banDaLuu.luaChon[muc.id] !== luaChon[muc.id]
  );
```

```javascript
const trangThai = banDaLuu
  ? coThayDoi
    ? 'Có thay đổi chưa lưu'
    : 'Đã lưu bộ trang phục'
  : 'Chưa lưu bộ trang phục';
```

### Giải thích

Biến `coThayDoi` dùng để kiểm tra bộ trang phục hiện tại có khác với bản đã lưu hay không.

Có 3 trường hợp:

- Chưa có bản lưu.
- Tên bộ trang phục đã thay đổi.
- Một trong các món đồ đã thay đổi.

Hàm `some()` kiểm tra xem có ít nhất một danh mục có lựa chọn khác với bản đã lưu hay không.

Hàm `trim()` giúp loại bỏ khoảng trắng ở đầu và cuối tên bộ đồ trước khi so sánh.

Dựa vào kết quả kiểm tra, ứng dụng hiển thị trạng thái chưa lưu, đã lưu hoặc có thay đổi chưa lưu.

## 13. Chức năng Alert khi lưu thông tin

```javascript
const xuLyLuu = () => {
  const ten = tenBoDo.trim();

  if (!ten) {
    Alert.alert(
      'Thiếu thông tin',
      'Vui lòng nhập tên bộ trang phục.',
      [{ text: 'Đã hiểu' }]
    );
    return;
  }

  setTenBoDo(ten);

  setBanDaLuu({
    ten,
    luaChon: { ...luaChon }
  });

  setThongBao('Lưu bộ trang phục thành công');

  Alert.alert(
    'Lưu thành công',
    `Bộ trang phục "${ten}" đã được lưu.`,
    [{ text: 'Đồng ý' }]
  );
};
```

### Giải thích

Khi người dùng nhấn nút Lưu thông tin, hàm `xuLyLuu()` được gọi.

Đầu tiên, chương trình kiểm tra tên bộ trang phục.

Nếu tên trống, Alert hiển thị thông báo thiếu thông tin và dừng hàm bằng `return`.

Nếu tên hợp lệ, chương trình lưu tên và các lựa chọn vào `banDaLuu`.

Sau đó, Alert hiển thị thông báo lưu thành công.

Cú pháp `{ ...luaChon }` tạo bản sao của các lựa chọn hiện tại để phục vụ việc so sánh sau này.

### Hình ảnh Alert lưu thành công

![Alert lưu thành công](./images/alert-luu.png)

## 14. Chức năng Alert khi xóa dữ liệu

```javascript
const xuLyXoa = () => {
  Alert.alert(
    'Xác nhận xóa dữ liệu',
    'Tên và các lựa chọn trang phục hiện tại sẽ được đặt lại. Bạn có muốn tiếp tục?',
    [
      {
        text: 'Hủy bỏ',
        style: 'cancel',
        onPress: () =>
          setThongBao('Đã hủy thao tác xóa')
      },
      {
        text: 'Đồng ý',
        style: 'destructive',
        onPress: () => {
          setTenBoDo('');
          setLuaChon(taoBoDo());
          setBanDaLuu(null);
          setDanhMuc('khoac');
          setThongBao('Đã xóa dữ liệu bộ trang phục');
        }
      }
    ],
    { cancelable: false }
  );
};
```

### Giải thích

Khi nhấn nút Xóa dữ liệu, ứng dụng không xóa ngay mà hiển thị Alert để xác nhận.

Hộp thoại có hai lựa chọn:

- Hủy bỏ: giữ nguyên dữ liệu và hiển thị thông báo đã hủy thao tác.
- Đồng ý: xóa tên bộ đồ, đặt lại lựa chọn trang phục và xóa bản đã lưu.

Thuộc tính `style: 'cancel'` dùng cho nút hủy.

Thuộc tính `style: 'destructive'` đánh dấu thao tác có tính chất xóa dữ liệu, cách hiển thị tùy theo nền tảng.

`cancelable: false` không cho đóng hộp thoại bằng cách chạm ra ngoài trên Android.

### Hình ảnh Alert xác nhận xóa

![Alert xác nhận xóa](./images/alert-xoa.png)

## 15. Chức năng Alert khi thoát

```javascript
const xuLyThoat = () => {
  const noiDung = coThayDoi
    ? 'Bạn còn thông tin chưa lưu. Bạn có chắc muốn kết thúc phiên sử dụng?'
    : 'Bạn có muốn kết thúc phiên sử dụng không?';

  Alert.alert(
    'Xác nhận thoát',
    noiDung,
    [
      {
        text: 'Hủy bỏ',
        style: 'cancel',
        onPress: () =>
          setThongBao('Đã hủy thao tác thoát')
      },
      {
        text: 'Đồng ý',
        onPress: () => {
          setDaThoat(true);
          setThongBao('Đã kết thúc phiên sử dụng');
        }
      }
    ],
    { cancelable: false }
  );
};
```

### Giải thích

Khi nhấn nút Thoát, ứng dụng kiểm tra trạng thái dữ liệu hiện tại.

Nếu còn thông tin chưa lưu, hộp thoại sẽ hiển thị cảnh báo tương ứng.

Nếu người dùng chọn Hủy bỏ, ứng dụng giữ nguyên giao diện.

Nếu chọn Đồng ý, biến `daThoat` được cập nhật thành `true` và ứng dụng chuyển sang màn hình kết thúc phiên.

Trong bài thực hành này, chức năng thoát được mô phỏng bằng việc chuyển giao diện, không đóng trực tiếp Expo Snack.

### Hình ảnh Alert xác nhận thoát

![Alert xác nhận thoát](./images/alert-thoat.png)

## 16. Chuyển giao diện bằng điều kiện

```javascript
if (daThoat) {
  return (
    <SafeAreaView style={s.khungThoat}>
      <StatusBar barStyle="light-content" />

      <View style={s.logoThoat}>
        <Text style={s.chuLogo}>FC.</Text>
      </View>

      <Text style={s.tieuDeThoat}>
        Hẹn gặp lại!
      </Text>

      <Text style={s.moTaThoat}>
        Phiên sử dụng tủ đồ đã kết thúc.
      </Text>

      <TouchableOpacity
        style={s.nutMoLai}
        onPress={moLai}
      >
        <Ionicons
          name="refresh-outline"
          size={20}
          color={mau.den}
        />

        <Text style={s.chuMoLai}>
          Mở lại ứng dụng
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
```

```javascript
const moLai = () => {
  setTenBoDo('Phố bụi');
  setLuaChon(taoBoDo());
  setBanDaLuu(null);
  setDanhMuc('khoac');
  setDaThoat(false);
  setThongBao('Đã bắt đầu phiên sử dụng mới');
};
```

### Giải thích

Khi `daThoat` có giá trị `true`, component App trả về giao diện kết thúc thay vì giao diện tủ đồ.

Nút Mở lại ứng dụng gọi hàm `moLai()` để đặt lại dữ liệu mặc định và đưa người dùng trở về giao diện chính.

Đây là cách sử dụng điều kiện để thay đổi nội dung hiển thị trong cùng một component.

## 17. Định dạng giao diện bằng StyleSheet

```javascript
const mau = {
  nen: '#F6F3ED',
  den: '#20211F',
  xam: '#777972',
  vien: '#D9D7D0',
  trang: '#FFFFFF',
  nhan: '#D6E4B8',
  nenAnh: '#E8E5DE'
};
```

```javascript
khungChinh: {
  flex: 1,
  backgroundColor: mau.nen
},

noiDung: {
  paddingHorizontal: 20,
  paddingTop: Platform.OS === 'android' ? 40 : 12,
  paddingBottom: 30
},

nutLuu: {
  backgroundColor: mau.den,
  borderRadius: 14,
  paddingVertical: 16,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 9,
  marginTop: 18
}
```

### Giải thích

Em khai báo bảng màu `mau` để sử dụng thống nhất trong toàn bộ ứng dụng.

`StyleSheet.create()` chứa các thuộc tính định dạng như màu sắc, kích thước, khoảng cách và cách sắp xếp component.

Một số thuộc tính sử dụng:

- `flex: 1`: cho phép component chiếm không gian còn lại.
- `borderRadius`: bo góc.
- `paddingHorizontal`: tạo khoảng cách bên trong theo chiều ngang.
- `marginTop`: tạo khoảng cách phía trên.
- `alignItems`: căn chỉnh theo trục phụ.
- `justifyContent`: căn chỉnh theo trục chính.
- `Platform.OS`: kiểm tra hệ điều hành để điều chỉnh khoảng cách phía trên.

## 18. Sử dụng ScrollView

```jsx
<ScrollView
  showsVerticalScrollIndicator={false}
  keyboardShouldPersistTaps="handled"
  contentContainerStyle={s.noiDung}
>
  {/* Nội dung giao diện tủ đồ */}
</ScrollView>
```

### Giải thích

Do ứng dụng có nhiều thành phần như bảng ảnh, danh mục, ô nhập và các nút chức năng nên nội dung có thể dài hơn màn hình điện thoại.

`ScrollView` giúp người dùng cuộn để xem toàn bộ nội dung.

`showsVerticalScrollIndicator={false}` ẩn thanh cuộn dọc.

`keyboardShouldPersistTaps="handled"` hỗ trợ xử lý thao tác nhấn vào các thành phần con khi bàn phím đang mở.

## 19. Sử dụng biểu tượng Ionicons

```jsx
<Ionicons
  name="bookmark-outline"
  size={21}
  color={mau.trang}
/>
```

```jsx
<Ionicons
  name={
    dangChon
      ? 'checkmark-circle'
      : 'ellipse-outline'
  }
  size={19}
  color={dangChon ? mau.den : mau.xam}
/>
```

### Giải thích

Ionicons được sử dụng để tăng khả năng nhận biết chức năng của các nút.

Ví dụ:

- bookmark-outline: lưu thông tin.
- trash-outline: xóa dữ liệu.
- log-out-outline: thoát.
- refresh-outline: mở lại ứng dụng.
- checkmark-circle: đánh dấu món đồ đang chọn.

Biểu tượng lựa chọn thay đổi theo state để người dùng biết món đồ nào đang được sử dụng.

## 20. Kết quả thực hành

Sau khi hoàn thành, ứng dụng có các chức năng:

- Hiển thị 4 danh mục với 8 hình ảnh trang phục.
- Chọn món đồ và cập nhật bảng phối đồ.
- Thay đổi tên bộ trang phục.
- Kiểm tra trạng thái lưu.
- Hiển thị Alert khi lưu thông tin.
- Xác nhận trước khi xóa dữ liệu.
- Cảnh báo khi thoát ứng dụng.
- Mở lại ứng dụng sau khi kết thúc phiên.
- Điều chỉnh kích thước ảnh để phù hợp với mobile.

Dữ liệu được quản lý bằng useState trong phiên sử dụng, chưa lưu vào cơ sở dữ liệu hoặc bộ nhớ lâu dài của thiết bị.

## 21. Nhận xét sau khi thực hành

Qua bài thực hành này, em hiểu rõ hơn cách sử dụng Alert trong React Native và cách kết hợp hộp thoại xác nhận với các thao tác thực tế.

