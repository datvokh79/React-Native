# DeviceStateApp – ARC CORE

## 1. Giới thiệu bài tập

- **Bài tập:** Bt05 – Ứng dụng giám sát trạng thái thiết bị
- **Tên ứng dụng:** DeviceStateApp
- **Tên giao diện:** ARC CORE
- **Sinh viên:** Võ Tiến Đạt
- **MSSV:** CDCNTT18B09
- **Lớp:** CĐ-CNTT18B

**Link ứng dụng Expo:**

- [Mở DeviceStateApp trên Expo Snack](https://snack.expo.dev/@tiendatkh79/devicestateapp)
- [Xem mã nguồn Bt05 trên GitHub](https://github.com/datvokh79/React-Native/tree/main/Bai03/Bt05)

Trong bài tập này, em xây dựng ứng dụng giám sát trạng thái thiết bị bằng React Native trên Expo Snack.

Ứng dụng có thể theo dõi trạng thái kết nối mạng, loại kết nối, trạng thái hoạt động của ứng dụng và ghi lại các sự kiện khi có sự thay đổi.

Về giao diện, em lấy cảm hứng từ hệ thống JARVIS trong Iron Man, sử dụng nền tối, các vòng HUD chuyển động và lò phản ứng năng lượng ở trung tâm. Em đặt tên giao diện là ARC CORE.

Ngoài chức năng giám sát mạng thật, em bổ sung chế độ mô phỏng để có thể kiểm tra sự thay đổi giao diện và nhật ký ngay khi chạm vào lò phản ứng.

### Giao diện chính của ứng dụng

![Giao diện chính ARC CORE](HinhAnh/01_GiamSatMangThat.png)

---

## 2. Các chức năng của ứng dụng

### Chức năng chính theo yêu cầu bài tập

- Hiển thị trạng thái kết nối mạng hiện tại.
- Hiển thị loại kết nối như Wi-Fi hoặc mạng di động.
- Hiển thị trạng thái trực tuyến bằng màu xanh lá.
- Hiển thị trạng thái ngoại tuyến bằng màu đỏ.
- Theo dõi trạng thái hoạt động của ứng dụng.
- Ghi lại thời gian khi ứng dụng chuyển vào nền hoặc hoạt động trở lại.
- Hiển thị 5 sự kiện gần nhất.
- Tự động cập nhật khi trạng thái thay đổi.
- Hủy các listener khi component bị tháo khỏi giao diện.

### Chức năng mở rộng

- Vẽ lò phản ứng bằng đồ họa SVG.
- Tạo hiệu ứng xoay các vòng HUD.
- Tạo hiệu ứng thay đổi độ sáng của lõi.
- Chạm vào lò phản ứng để mô phỏng ngắt hoặc khôi phục kết nối.
- Thay đổi màu sắc giao diện theo trạng thái mô phỏng.
- Ghi sự kiện mô phỏng vào nhật ký.
- Cho phép quay về chế độ giám sát mạng thật.

**Lưu ý:** Chức năng chạm vào lò phản ứng chỉ mô phỏng trạng thái kết nối trong ứng dụng. Chức năng này không bật hoặc tắt Wi-Fi, dữ liệu di động hay thay đổi cài đặt mạng của thiết bị.

---

## 3. Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| Expo Snack | Viết code, chạy thử và chia sẻ ứng dụng |
| React Hooks | Quản lý trạng thái và vòng đời component |
| NetInfo | Theo dõi kết nối mạng thực tế |
| AppState | Theo dõi trạng thái hoạt động của ứng dụng |
| react-native-svg | Vẽ lò phản ứng và các vòng HUD |
| Animated | Tạo hiệu ứng xoay và thay đổi độ sáng |
| Pressable | Xử lý thao tác chạm vào lò phản ứng |
| StyleSheet | Định dạng giao diện |

---

## 4. Cấu trúc thư mục và component

```text
Bt05/
├── App.js
├── GiaoDien.js
├── LoPhanUng.js
├── BangTrangThai.js
├── NhatKy.js
├── Readme.md
└── HinhAnh/
    ├── 01_GiamSatMangThat.png
    ├── 02_MatKetNoiMang.png
    ├── 03_CheDoGiaLap.png
    ├── 04_BangTrangThai.png
    └── 05_NhatKyHeThong.png
```

### App.js

Component chính của ứng dụng, có nhiệm vụ:

- Quản lý trạng thái kết nối mạng.
- Quản lý chế độ giám sát và mô phỏng.
- Theo dõi trạng thái hoạt động của ứng dụng.
- Xử lý thao tác chạm vào lò phản ứng.
- Thêm sự kiện vào nhật ký.
- Truyền dữ liệu xuống các component con.

### GiaoDien.js

Chứa bảng màu dùng chung cho ứng dụng, giúp các component sử dụng màu sắc thống nhất.

### LoPhanUng.js

Component vẽ lò phản ứng ARC CORE, bao gồm lõi tam giác, các vòng HUD, vòng xoay và hiệu ứng phát sáng.

### BangTrangThai.js

Component hiển thị trạng thái kết nối mạng, loại mạng và trạng thái hoạt động của ứng dụng.

### NhatKy.js

Component hiển thị các sự kiện gần nhất cùng thời gian và màu sắc tương ứng.

---

## 5. Giải thích code và sự thay đổi giao diện

### 5.1. Thiết lập màu sắc chung – GiaoDien.js

```javascript
export const mau = {
  nen: '#050B14',
  bang: '#0B1827',
  vien: '#1C3C52',
  cyan: '#43D9FF',
  xanh: '#4ADE80',
  do: '#FF465C',
  chu: '#E3F5FF',
  chuPhu: '#7898AD',
};
```

Em khai báo màu sắc trong một file riêng để các component sử dụng thống nhất.

- `nen`: Màu nền chính.
- `bang`: Màu nền của các bảng thông tin.
- `vien`: Màu đường viền.
- `cyan`: Màu năng lượng và các chi tiết HUD.
- `xanh`: Màu biểu thị kết nối trực tuyến.
- `do`: Màu biểu thị mất kết nối.
- `chu`: Màu chữ chính.
- `chuPhu`: Màu chữ phụ.

Việc tách bảng màu giúp em dễ thay đổi giao diện mà không phải sửa màu trực tiếp ở nhiều component.

### 5.2. Quản lý trạng thái – App.js

```javascript
const [mangThat, setMangThat] = useState(false);
const [giaLap, setGiaLap] = useState(null);
const [daKiemTra, setDaKiemTra] = useState(false);
const [loaiMang, setLoaiMang] = useState('unknown');

const [trangThaiApp, setTrangThaiApp] = useState(
  AppState.currentState || 'active'
);

const [suKien, setSuKien] = useState([]);

const online = giaLap ?? mangThat;
```

Em sử dụng `useState` để lưu các dữ liệu có thể thay đổi trong quá trình ứng dụng hoạt động.

- `mangThat`: Trạng thái mạng do NetInfo cung cấp.
- `giaLap`: Trạng thái kết nối do người dùng mô phỏng.
- `daKiemTra`: Cho biết đã nhận được thông tin mạng hay chưa.
- `loaiMang`: Loại kết nối hiện tại.
- `trangThaiApp`: Trạng thái hoạt động của ứng dụng.
- `suKien`: Danh sách các sự kiện trong nhật ký.

Dòng `giaLap ?? mangThat` giúp lựa chọn trạng thái hiển thị.

Nếu `giaLap` là `null`, ứng dụng sử dụng trạng thái mạng thật. Nếu `giaLap` là `true` hoặc `false`, ứng dụng sử dụng trạng thái mô phỏng.

### 5.3. Theo dõi kết nối mạng – App.js

```javascript
const huyTheoDoiMang = NetInfo.addEventListener((state) => {
  const coMang =
    state.isConnected === true &&
    state.isInternetReachable !== false;

  setMangThat(coMang);
  setDaKiemTra(true);
  setLoaiMang(state.type);

  const maTrangThai = `${coMang}-${state.type}`;

  if (mangTruoc.current !== maTrangThai) {
    themSuKien(
      coMang
        ? `Kết nối mạng: ${state.type}`
        : 'Mất kết nối mạng',
      coMang ? mau.xanh : mau.do
    );

    mangTruoc.current = maTrangThai;
  }
});
```

Em sử dụng `NetInfo.addEventListener()` để theo dõi sự thay đổi kết nối mạng.

`state.isConnected` cho biết thiết bị có kết nối mạng hay không.

`state.isInternetReachable` cung cấp thông tin về khả năng truy cập Internet. Trong bài này, khi giá trị chưa xác định, ứng dụng vẫn xem kết nối là trực tuyến nếu thiết bị đang kết nối mạng.

`state.type` dùng để xác định loại kết nối.

Sau khi nhận dữ liệu, ứng dụng cập nhật trạng thái bằng `setMangThat`, `setDaKiemTra` và `setLoaiMang`.

Em sử dụng `mangTruoc` để so sánh với trạng thái trước đó, tránh ghi lặp nhật ký khi trạng thái không thay đổi.

Khi kết nối thay đổi, bảng trạng thái và màu sắc lò phản ứng cũng được cập nhật theo nếu đang ở chế độ giám sát mạng thật.

#### Khi có kết nối mạng

Ứng dụng hiển thị trạng thái trực tuyến, lò phản ứng phát sáng màu cyan và bảng kết nối hiển thị thông tin mạng hiện tại.

![Giao diện khi có kết nối mạng](HinhAnh/01_GiamSatMangThat.png)

#### Khi mất kết nối mạng

Khi thiết bị mất kết nối, ứng dụng cập nhật trạng thái ngoại tuyến và chuyển màu lò phản ứng sang đỏ.

![Giao diện khi mất kết nối mạng](HinhAnh/02_MatKetNoiMang.png)

### 5.4. Theo dõi trạng thái hoạt động của ứng dụng

```javascript
const theoDoiApp = AppState.addEventListener(
  'change',
  (nextState) => {
    if (appTruoc.current === nextState) return;

    setTrangThaiApp(nextState);

    if (nextState === 'background') {
      themSuKien(
        'Ứng dụng chuyển vào nền',
        mau.do
      );
    } else if (nextState === 'active') {
      themSuKien(
        'Ứng dụng trở lại hoạt động',
        mau.cyan
      );
    } else {
      themSuKien(
        'Ứng dụng tạm ngưng',
        mau.chuPhu
      );
    }

    appTruoc.current = nextState;
  }
);
```

Em sử dụng `AppState` để theo dõi trạng thái của ứng dụng.

Các trạng thái được xử lý gồm:

- `active`: Ứng dụng đang hoạt động.
- `background`: Ứng dụng chuyển vào nền.
- `inactive`: Ứng dụng tạm ngưng hoạt động trên các nền tảng có hỗ trợ trạng thái này.

Khi trạng thái thay đổi, ứng dụng cập nhật bảng thông tin và thêm sự kiện vào nhật ký cùng thời gian ghi nhận.

Việc nhận sự kiện khi chạy nền phụ thuộc vào hệ điều hành và môi trường chạy ứng dụng.

Những sự kiện thay đổi trạng thái ứng dụng có thể được xem trong phần nhật ký hệ thống ở mục 5.12.

### 5.5. Tạo lò phản ứng – LoPhanUng.js

Lò phản ứng là thành phần giao diện chính của ARC CORE.

Em sử dụng thư viện `react-native-svg` để vẽ bằng các hình vector thay vì sử dụng một ảnh tĩnh.

Các thành phần chính gồm:

- `Svg`: Khung đồ họa.
- `Circle`: Vẽ các vòng tròn.
- `Line`: Vẽ các vạch chia HUD.
- `Polygon`: Vẽ lõi tam giác và các chi tiết hình học.
- `Path`: Vẽ các cung tròn và đường nét cơ khí.
- `G`: Nhóm các thành phần đồ họa.
- `LinearGradient`: Tạo chuyển màu cho lõi.
- `RadialGradient`: Tạo vùng ánh sáng xung quanh.

Ví dụ đoạn code tạo các vạch chia bên ngoài:

```javascript
{Array.from({ length: 96 }).map((_, i) => (
  <Line
    key={i}
    x1="160"
    y1="11"
    x2="160"
    y2={i % 4 === 0 ? 24 : 17}
    stroke={mauLoi}
    strokeWidth={i % 4 === 0 ? 2 : 1}
    opacity={i % 4 === 0 ? 1 : 0.4}
    transform={`rotate(${i * 3.75} 160 160)`}
  />
))}
```

Em tạo 96 vạch chia xung quanh tâm lò phản ứng.

Mỗi vạch được xoay 3,75 độ để phân bố đều trên một vòng tròn. Cứ mỗi 4 vạch sẽ có một vạch dài và sáng hơn để tạo cảm giác giống thước đo kỹ thuật.

Đoạn code tạo lõi tam giác:

```javascript
<Polygon
  points="126,139 194,139 160,197"
  fill="url(#loiNangLuong)"
  stroke="#E3FAFF"
  strokeWidth="2"
/>
```

Ba tọa độ tạo thành một tam giác hướng xuống. Phần tô màu sử dụng gradient để tạo cảm giác phát sáng.

Các lớp đồ họa được đặt chồng lên nhau bằng `position: 'absolute'` và giới hạn trong khung lò phản ứng.

```javascript
khung: {
  width: '100%',
  aspectRatio: 1,
  maxWidth: 340,
  alignSelf: 'center',
  position: 'relative',
  overflow: 'hidden',
},
```

`aspectRatio: 1` giúp khung luôn có tỷ lệ vuông.

`overflow: 'hidden'` giúp các chi tiết đồ họa không tràn ra ngoài khung và che lên các thành phần khác.

### 5.6. Tạo hiệu ứng xoay và phát sáng

Em sử dụng `Animated` để tạo chuyển động cho lò phản ứng.

```javascript
const xoayNgoai = useRef(
  new Animated.Value(0)
).current;

const xoayTrong = useRef(
  new Animated.Value(0)
).current;

const nhipSang = useRef(
  new Animated.Value(0)
).current;
```

Mỗi giá trị điều khiển một hiệu ứng riêng.

- `xoayNgoai`: Điều khiển vòng xoay bên ngoài.
- `xoayTrong`: Điều khiển vòng xoay bên trong.
- `nhipSang`: Điều khiển độ sáng của lõi.

Ví dụ hiệu ứng xoay:

```javascript
const vongNgoai = Animated.loop(
  Animated.timing(xoayNgoai, {
    toValue: 1,
    duration: 26000,
    easing: Easing.linear,
    useNativeDriver: true,
  })
);
```

`Animated.loop()` giúp hiệu ứng lặp lại liên tục.

`duration: 26000` tương ứng với 26 giây cho một vòng xoay.

`Easing.linear` giúp tốc độ xoay đều.

```javascript
const gocNgoai = xoayNgoai.interpolate({
  inputRange: [0, 1],
  outputRange: ['0deg', '360deg'],
});

const gocTrong = xoayTrong.interpolate({
  inputRange: [0, 1],
  outputRange: ['360deg', '0deg'],
});
```

Hai vòng xoay theo hai chiều ngược nhau, trong khi lõi tam giác ở giữa giữ nguyên vị trí.

Độ sáng được thay đổi thông qua thuộc tính `opacity`:

```javascript
const doSang = nhipSang.interpolate({
  inputRange: [0, 1],
  outputRange: [0.8, 1],
});
```

Hiệu ứng thay đổi độ trong suốt từ 0.8 đến 1 giúp lõi có nhịp phát sáng nhẹ.

Khi component bị tháo, các hiệu ứng được dừng bằng `.stop()` để tránh tiếp tục chạy không cần thiết.

### 5.7. Thay đổi màu lò phản ứng theo trạng thái

```javascript
const mauLoi = online ? mau.cyan : mau.do;
```

Khi `online` là `true`, lò phản ứng sử dụng màu cyan.

Khi `online` là `false`, lò phản ứng chuyển sang màu đỏ.

Giá trị `online` được truyền từ component `App` xuống:

```javascript
<LoPhanUng online={online} />
```

Nhờ đó, lò phản ứng không cần tự theo dõi mạng mà chỉ hiển thị theo trạng thái được component cha truyền vào.

Sự thay đổi màu sắc giúp người dùng nhận biết trạng thái kết nối ngay cả khi chưa đọc thông tin trong bảng trạng thái.

### 5.8. Chạm vào lò phản ứng để mô phỏng

Đây là tính năng mở rộng do em bổ sung để tăng khả năng tương tác và minh họa sự thay đổi trạng thái giao diện.

```javascript
const dieuKhienLoi = () => {
  if (!daKiemTra) return;

  const trangThaiMoi = !online;

  setGiaLap(trangThaiMoi);

  themSuKien(
    trangThaiMoi
      ? 'Khôi phục kết nối (mô phỏng)'
      : 'Ngắt kết nối (mô phỏng)',
    trangThaiMoi ? mau.xanh : mau.do
  );
};
```

Khi người dùng chạm vào lò phản ứng, em đảo ngược trạng thái hiển thị bằng `!online`.

Sau đó, ứng dụng cập nhật trạng thái mô phỏng và thêm một sự kiện vào nhật ký.

Em sử dụng `Pressable` để nhận thao tác chạm:

```javascript
<Pressable
  onPress={dieuKhienLoi}
  disabled={!daKiemTra}
  accessibilityRole="button"
  accessibilityLabel="Điều khiển kết nối mô phỏng"
>
  <LoPhanUng online={online} />
</Pressable>
```

Kết quả:

- Chạm lần đầu khi đang trực tuyến: lõi chuyển đỏ.
- Chạm lần tiếp theo: lõi trở lại cyan.
- Bảng trạng thái và nhật ký cập nhật theo.
- Chế độ mô phỏng được ghi rõ trên giao diện.

**Hình minh chứng chế độ mô phỏng:**

![Chế độ giả lập ARC CORE](HinhAnh/03_CheDoGiaLap.png)

Chức năng này không ngắt kết nối mạng thật của thiết bị. NetInfo vẫn tiếp tục theo dõi kết nối thực tế.

### 5.9. Trở về chế độ giám sát mạng thật

```javascript
const troVeMangThat = () => {
  setGiaLap(null);

  themSuKien(
    'Khôi phục chế độ giám sát mạng thật',
    mau.cyan
  );
};
```

Khi người dùng chọn trở về giám sát mạng thật, em đặt `giaLap` về `null`.

Lúc này, biểu thức `giaLap ?? mangThat` sẽ sử dụng trạng thái mạng thật để cập nhật giao diện.

Chế độ mô phỏng chỉ xuất hiện khi người dùng tương tác với lõi. Người dùng có thể quay lại giám sát mạng thật bất cứ lúc nào.

### 5.10. Hiển thị bảng trạng thái – BangTrangThai.js

Component này nhận dữ liệu từ App.js thông qua props.

```javascript
<BangTrangThai
  online={online}
  loaiMang={loaiMang}
  trangThaiApp={trangThaiApp}
/>
```

Trong component, em sử dụng điều kiện để thay đổi nội dung và màu sắc:

```javascript
<OThongTin
  nhan="KẾT NỐI"
  giaTri={online ? 'Trực tuyến' : 'Ngoại tuyến'}
  chiTiet={tenMang[loaiMang] || loaiMang}
  mauSac={online ? mau.xanh : mau.do}
/>
```

Khi `online` thay đổi, nội dung hiển thị sẽ thay đổi giữa trực tuyến và ngoại tuyến.

Màu xanh lá biểu thị trạng thái trực tuyến, màu đỏ biểu thị trạng thái ngoại tuyến.

Trong chế độ mô phỏng, loại mạng vẫn là loại kết nối thực tế do NetInfo cung cấp.

Em tách bảng thông tin thành component riêng để có thể tái sử dụng cùng một kiểu hiển thị cho kết nối mạng và trạng thái ứng dụng.

**Hình minh chứng bảng trạng thái thiết bị:**

![Bảng trạng thái thiết bị](HinhAnh/04_BangTrangThai.png)

### 5.11. Ghi nhật ký sự kiện

```javascript
const maSuKien = useRef(0);

const themSuKien = (noiDung, mauSac) => {
  const muc = {
    id: ++maSuKien.current,
    noiDung,
    mau: mauSac,
    gio: new Date().toLocaleTimeString('vi-VN'),
  };

  setSuKien((cu) => [muc, ...cu].slice(0, 5));
};
```

Mỗi sự kiện gồm:

- `id`: Mã định danh.
- `noiDung`: Nội dung sự kiện.
- `mau`: Màu đánh dấu.
- `gio`: Thời gian ghi nhận.

Em sử dụng `useRef` để tăng mã sự kiện mà không cần tạo thêm một lần render chỉ để cập nhật mã.

Dòng `[muc, ...cu]` đưa sự kiện mới lên đầu danh sách.

Hàm `.slice(0, 5)` chỉ giữ lại 5 sự kiện gần nhất. Khi có sự kiện thứ 6, sự kiện cũ nhất sẽ bị loại khỏi danh sách.

### 5.12. Hiển thị nhật ký – NhatKy.js

```javascript
<NhatKy suKien={suKien} />
```

Component NhatKy nhận danh sách sự kiện từ App.js.

```javascript
{suKien.map((muc, i) => (
  <View key={muc.id} style={styles.dong}>
    <View style={styles.truc}>
      <View
        style={[
          styles.diem,
          { backgroundColor: muc.mau },
        ]}
      />

      {i < suKien.length - 1 && (
        <View style={styles.duong} />
      )}
    </View>

    <View style={styles.noiDung}>
      <Text style={styles.moTa}>
        {muc.noiDung}
      </Text>

      <Text style={styles.thoiGian}>
        {muc.gio}
      </Text>
    </View>
  </View>
))}
```

Em sử dụng `.map()` để hiển thị từng sự kiện.

Các sự kiện được trình bày theo dạng timeline, có điểm đánh dấu, đường nối, nội dung và thời gian.

Màu của điểm đánh dấu được lấy từ dữ liệu sự kiện, giúp phân biệt các trạng thái mạng và hoạt động của hệ thống.

Nhật ký được lưu trong state khi ứng dụng đang chạy, không lưu vào cơ sở dữ liệu.

**Hình minh chứng nhật ký hệ thống:**

![Nhật ký hệ thống ARC CORE](HinhAnh/05_NhatKyHeThong.png)

### 5.13. Hủy listener khi component bị tháo

```javascript
return () => {
  huyTheoDoiMang();
  theoDoiApp.remove();
};
```

Em sử dụng hàm cleanup trong `useEffect` để hủy các listener đã đăng ký.

- `huyTheoDoiMang()`: Hủy theo dõi kết nối mạng.
- `theoDoiApp.remove()`: Hủy theo dõi trạng thái ứng dụng.

Việc dọn dẹp giúp tránh listener tiếp tục hoạt động khi component không còn được sử dụng.

---

## 6. Kiểm thử ứng dụng

| Thao tác kiểm thử | Kết quả mong đợi |
|---|---|
| Mở ứng dụng khi có mạng | Hiển thị ONLINE, lõi cyan |
| Tắt Wi-Fi và dữ liệu di động | Hiển thị OFFLINE, lõi đỏ |
| Bật lại kết nối | Giao diện cập nhật theo mạng thật |
| Chuyển ứng dụng xuống nền | Ghi nhận sự kiện background khi hệ điều hành cung cấp |
| Mở lại ứng dụng | Ghi nhận sự kiện active |
| Chạm vào lõi | Chuyển trạng thái mô phỏng |
| Chạm vào lõi lần nữa | Khôi phục trạng thái mô phỏng |
| Chọn trở về giám sát mạng thật | Hiển thị trạng thái mạng thực tế |
| Phát sinh hơn 5 sự kiện | Chỉ hiển thị 5 sự kiện mới nhất |

---

## 7. Kết luận

Qua bài tập này, em đã sử dụng React Native để xây dựng ứng dụng theo dõi trạng thái thiết bị, kết hợp quản lý state, theo dõi sự kiện và cập nhật giao diện tự động.

Em cũng thực hành chia ứng dụng thành các component riêng, truyền dữ liệu qua props, sử dụng SVG để vẽ giao diện và Animated để tạo chuyển động.

Phần mô phỏng lò phản ứng là chức năng mở rộng nhằm minh họa sự thay đổi trạng thái và nhật ký sự kiện. Chức năng giám sát kết nối mạng thật vẫn được giữ làm chức năng chính của bài tập.

---

## 8. Link ứng dụng

- **Expo Snack:** [DeviceStateApp – ARC CORE](https://snack.expo.dev/@tiendatkh79/devicestateapp)
- **GitHub:** [Mã nguồn bài tập Bt05](https://github.com/datvokh79/React-Native/tree/main/Bai03/Bt05)
