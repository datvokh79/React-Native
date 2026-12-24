# BÀI TẬP 10: XÂY DỰNG ỨNG DỤNG GIỎ HÀNG BẰNG REDUX

## 1. Giới thiệu đề tài

Trong bài tập này, em xây dựng một ứng dụng mua sắm thú cưng có tên **PAW HOUSE – Modern Pet Store** bằng React Native.

Ứng dụng được thiết kế theo mô hình cửa hàng trực tuyến chuyên cung cấp các sản phẩm dành cho chó và mèo như thức ăn, đồ chơi, phụ kiện và sản phẩm chăm sóc thú cưng.

Mục đích chính của bài tập là tìm hiểu cách sử dụng Redux để quản lý dữ liệu giỏ hàng. Thay vì lưu thông tin giỏ hàng riêng lẻ ở từng màn hình, em sử dụng Redux Store để lưu trữ và cập nhật dữ liệu tập trung. Nhờ đó, số lượng sản phẩm và tổng tiền được đồng bộ khi chuyển đổi giữa các màn hình.

Ứng dụng được xây dựng trên Expo Snack, sử dụng JavaScript và React Native.

**Expo Snack:** https://snack.expo.dev/@tiendatkh79/shoppingapp

## 2. Công nghệ sử dụng

| Công nghệ | Công dụng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng di động |
| JavaScript | Xử lý dữ liệu và các chức năng |
| Redux Toolkit | Quản lý và cập nhật dữ liệu giỏ hàng |
| React Redux | Kết nối các component với Redux Store |
| Expo Snack | Viết code và chạy thử ứng dụng |
| Expo Vector Icons | Hiển thị biểu tượng trong giao diện |
| React Native StyleSheet | Thiết lập màu sắc, kích thước và bố cục |

## 3. Các chức năng của ứng dụng

Ứng dụng PAW HOUSE có những chức năng chính sau:

### 3.1. Trang chủ và danh sách sản phẩm

- Hiển thị danh sách 8 sản phẩm mẫu.
- Mỗi sản phẩm có hình ảnh, tên, danh mục, giá bán và đánh giá.
- Phân loại sản phẩm theo các nhóm: Tất cả, Thức ăn, Đồ chơi, Phụ kiện và Chăm sóc.
- Nhấn vào sản phẩm để mở màn hình chi tiết.
- Có thể thêm sản phẩm trực tiếp vào giỏ hàng.
- Hiển thị số lượng sản phẩm hiện có trên biểu tượng giỏ hàng.

### 3.2. Chi tiết sản phẩm

- Hiển thị hình ảnh sản phẩm.
- Hiển thị tên, danh mục, giá bán, đánh giá, mô tả và số lượng tồn kho.
- Có nút thêm sản phẩm vào giỏ hàng.
- Có thể chuyển nhanh sang màn hình giỏ hàng.

### 3.3. Quản lý giỏ hàng

- Hiển thị các sản phẩm đã chọn.
- Tăng hoặc giảm số lượng sản phẩm.
- Xóa sản phẩm khỏi giỏ hàng.
- Tự động tính tổng số lượng sản phẩm.
- Tự động tính tổng tiền cần thanh toán.
- Kiểm tra số lượng dựa trên tồn kho được khai báo.
- Hiển thị giao diện riêng khi giỏ hàng chưa có sản phẩm.

### 3.4. Xác nhận đặt hàng

- Hiển thị số lượng và tổng giá trị đơn hàng.
- Cho phép người dùng kiểm tra thông tin trước khi xác nhận.
- Khi xác nhận, ứng dụng xóa dữ liệu giỏ hàng trong Redux.
- Hiển thị thông báo đặt hàng thành công.
- Có thể quay về trang chủ để tiếp tục mua sắm.

Lưu ý: Chức năng đặt hàng trong bài tập chỉ mô phỏng quá trình xác nhận, chưa kết nối cơ sở dữ liệu hoặc cổng thanh toán trực tuyến.

## 4. Cấu trúc thư mục dự án

```text
ShoppingApp/
│
├── App.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── DetailScreen.js
│   ├── CartScreen.js
│   └── CheckoutScreen.js
│
├── components/
│   ├── ProductCard.js
│   ├── ProductDetail.js
│   ├── CartItem.js
│   ├── CartBadge.js
│   └── CartSummary.js
│
├── redux/
│   ├── store.js
│   └── cartSlice.js
│
├── data/
│   └── products.js
│
└── styles/
    └── colors.js
```

Các thư mục được chia theo nhiệm vụ để dễ tìm kiếm, chỉnh sửa và quản lý code trong quá trình xây dựng ứng dụng.

## 5. Giải thích các file và đoạn code chính

### 5.1. File App.js

Đây là file chính của ứng dụng, có nhiệm vụ khởi tạo Redux Provider và quản lý việc chuyển đổi giữa các màn hình.

**Kết nối Redux Store:**

```javascript
import { Provider, useSelector } from 'react-redux';
import store from './redux/store';
```

`Provider` được sử dụng để cung cấp Redux Store cho các component bên trong ứng dụng. Nhờ đó, những màn hình cần sử dụng dữ liệu giỏ hàng có thể truy cập chung một nguồn dữ liệu.

```jsx
export default function App() {
  return (
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
}
```

Đoạn code trên bọc `MainApp` bằng `Provider`, giúp các component con có thể sử dụng `useSelector` và `useDispatch`.

**Quản lý màn hình:**

```javascript
const [currentScreen, setCurrentScreen] = useState('home');
const [selectedProduct, setSelectedProduct] = useState(null);
```

- `currentScreen`: xác định màn hình hiện tại đang hiển thị.
- `selectedProduct`: lưu thông tin sản phẩm được người dùng chọn.

Ứng dụng sử dụng `switch` để lựa chọn màn hình cần hiển thị, gồm trang chủ, chi tiết sản phẩm, giỏ hàng và xác nhận đơn hàng.

Ngoài ra, `useSelector` được dùng để lấy danh sách sản phẩm trong giỏ. Tổng số lượng được tính bằng `reduce()` và truyền vào `CartBadge` để cập nhật số trên biểu tượng giỏ hàng.

### 5.2. File data/products.js

File này lưu danh sách sản phẩm mẫu được sử dụng trong ứng dụng.

Mỗi sản phẩm được tổ chức dưới dạng một object gồm các thuộc tính:

| Thuộc tính | Ý nghĩa |
|---|---|
| id | Mã định danh sản phẩm |
| name | Tên sản phẩm |
| category | Danh mục sản phẩm |
| price | Giá bán |
| description | Mô tả sản phẩm |
| image | Đường dẫn hình ảnh |
| rating | Điểm đánh giá |
| stock | Số lượng tồn kho |

Ví dụ cách khai báo một sản phẩm:

```javascript
{
  id: 'SP01',
  name: 'Hạt dinh dưỡng cho chó, mèo',
  category: 'Thức ăn',
  price: 185000,
  rating: 4.9,
  stock: 25
}
```

Danh sách này được xuất ra bằng `export default products` để các màn hình có thể import và sử dụng.

Việc tách dữ liệu khỏi giao diện giúp code gọn hơn. Khi muốn thêm hoặc thay đổi sản phẩm, chỉ cần chỉnh sửa file dữ liệu mà không phải viết lại phần hiển thị.

### 5.3. File styles/colors.js

File này lưu các mã màu được sử dụng chung trong ứng dụng.

Một số màu chính:

| Tên biến | Mã màu | Công dụng |
|---|---|---|
| nen | #F7F6F0 | Màu nền chính |
| xanhLa | #A8B99A | Màu xanh lá nhạt |
| xanhDam | #526B50 | Màu chủ đạo |
| camDat | #E8B98D | Màu nhấn |
| chu | #343A33 | Màu chữ chính |
| trang | #FFFFFF | Màu trắng |
| xam | #858B82 | Màu chữ phụ |
| vien | #E6E5DC | Màu đường viền |

Các component import file màu này để sử dụng thống nhất. Cách làm này giúp thay đổi giao diện dễ dàng hơn và tránh phải khai báo lặp lại mã màu ở nhiều file.

### 5.4. File redux/store.js

Đây là file khởi tạo Redux Store, nơi tập trung quản lý dữ liệu dùng chung của ứng dụng.

```javascript
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
```

Trong đó:

- `configureStore()` tạo Redux Store.
- `cartReducer` là reducer xử lý các thao tác liên quan đến giỏ hàng.
- `cart` là tên nhánh dữ liệu được đăng ký trong Store.

Do đó, khi lấy dữ liệu giỏ hàng ở các component, có thể sử dụng:

```javascript
const cartItems = useSelector(
  (state) => state.cart.items
);
```

### 5.5. File redux/cartSlice.js

Đây là một trong những file quan trọng nhất của bài tập. File sử dụng `createSlice()` của Redux Toolkit để quản lý trạng thái giỏ hàng và định nghĩa các thao tác thay đổi dữ liệu.

Trạng thái ban đầu:

```javascript
const initialState = {
  items: [],
};
```

Ban đầu giỏ hàng chưa có sản phẩm nên `items` là một mảng rỗng.

Các reducer được xây dựng gồm:

**addToCart**

Dùng để thêm sản phẩm vào giỏ hàng. Khi thêm một sản phẩm đã tồn tại, chương trình tăng số lượng thay vì tạo thêm một dòng sản phẩm trùng lặp. Nếu sản phẩm chưa tồn tại thì thêm sản phẩm mới với số lượng ban đầu là 1.

Đồng thời, code kiểm tra tồn kho trước khi cho phép thêm sản phẩm.

**increaseQuantity**

Tăng số lượng sản phẩm đã có trong giỏ. Chỉ tăng khi số lượng hiện tại chưa đạt giới hạn tồn kho.

**decreaseQuantity**

Giảm số lượng sản phẩm. Số lượng không được giảm xuống dưới 1.

**removeFromCart**

Xóa sản phẩm khỏi giỏ hàng bằng cách lọc danh sách và loại bỏ sản phẩm có mã định danh tương ứng.

**clearCart**

Xóa toàn bộ sản phẩm trong giỏ hàng sau khi người dùng xác nhận đặt hàng.

Các action được export để những màn hình khác có thể import và gọi thông qua `dispatch()`.

Việc sử dụng Redux Toolkit giúp các thao tác cập nhật dữ liệu được tập trung tại một nơi, tránh phải quản lý nhiều trạng thái giỏ hàng riêng biệt ở từng màn hình.

### 5.6. File components/ProductCard.js

Component này chịu trách nhiệm hiển thị một sản phẩm dưới dạng thẻ trong danh sách trang chủ.

Component nhận hai props:

- `product`: dữ liệu sản phẩm cần hiển thị.
- `onPress`: hàm được gọi khi người dùng nhấn vào thẻ sản phẩm.

Các thông tin được hiển thị gồm hình ảnh, danh mục, tên sản phẩm, giá bán và đánh giá.

Giá bán được định dạng bằng:

```javascript
product.price.toLocaleString('vi-VN')
```

Cách định dạng này giúp giá tiền hiển thị theo cách viết số quen thuộc tại Việt Nam.

Component được thiết kế riêng để có thể sử dụng lại cho nhiều sản phẩm mà không cần viết lại giao diện.

### 5.7. File components/ProductDetail.js

Component này hiển thị thông tin chi tiết của sản phẩm được chọn.

Nó nhận dữ liệu thông qua props `product`, sau đó hiển thị hình ảnh, danh mục, tên, giá, đánh giá, mô tả và số lượng tồn kho.

Component này không trực tiếp quản lý việc thêm sản phẩm vào giỏ hàng. Nhiệm vụ chính là trình bày thông tin, còn thao tác thêm sản phẩm được xử lý trong `DetailScreen.js`.

### 5.8. File components/CartItem.js

Component này hiển thị từng sản phẩm trong giỏ hàng.

Các props được nhận gồm:

- `item`: thông tin sản phẩm và số lượng hiện tại.
- `onIncrease`: hàm tăng số lượng.
- `onDecrease`: hàm giảm số lượng.
- `onRemove`: hàm xóa sản phẩm.

Component hiển thị tên sản phẩm, giá, số lượng và thành tiền của từng sản phẩm.

Thành tiền được tính bằng giá sản phẩm nhân với số lượng đang chọn.

Ngoài ra, component kiểm tra số lượng tồn kho để vô hiệu hóa nút tăng khi sản phẩm đã đạt giới hạn. Nút giảm cũng bị vô hiệu hóa khi số lượng chỉ còn 1.

Các thao tác thay đổi dữ liệu được truyền từ `CartScreen.js` xuống thông qua props, giúp component tập trung vào phần hiển thị và tương tác của từng sản phẩm.

### 5.9. File components/CartBadge.js

Component này hiển thị huy hiệu số lượng trên biểu tượng giỏ hàng.

Component nhận props `count`, là tổng số lượng sản phẩm hiện có trong giỏ.

Nếu số lượng bằng 0, component không hiển thị huy hiệu. Nếu số lượng lớn hơn 99, nội dung được thay bằng `99+` để tránh làm huy hiệu quá rộng.

Dữ liệu được lấy từ Redux nên huy hiệu sẽ thay đổi khi người dùng thêm, tăng, giảm hoặc xóa sản phẩm.

### 5.10. File components/CartSummary.js

Component này hiển thị khu vực tổng kết giỏ hàng.

Các props gồm:

- `totalQuantity`: tổng số lượng sản phẩm.
- `totalPrice`: tổng giá trị giỏ hàng.
- `onCheckout`: hàm chuyển sang bước xác nhận đơn hàng.

Component hiển thị số lượng sản phẩm, tạm tính và tổng thanh toán. Nút thanh toán sẽ bị vô hiệu hóa khi giỏ hàng trống.

Phần tính toán tổng tiền được thực hiện tại `CartScreen.js`, sau đó truyền kết quả vào component này. Cách phân chia như vậy giúp component chỉ đảm nhận nhiệm vụ hiển thị và không phải tự truy cập Redux.

### 5.11. File screens/HomeScreen.js

Đây là màn hình trang chủ của PAW HOUSE.

File này có nhiệm vụ hiển thị thương hiệu, banner giới thiệu, danh mục sản phẩm và danh sách sản phẩm.

Một số đoạn code đáng chú ý:

**Lọc sản phẩm theo danh mục:**

```javascript
const filteredProducts =
  selectedCategory === 'Tất cả'
    ? products
    : products.filter(
        (item) => item.category === selectedCategory
      );
```

Khi chọn danh mục Tất cả, ứng dụng hiển thị toàn bộ sản phẩm. Nếu chọn một danh mục cụ thể, `filter()` sẽ lọc ra những sản phẩm có `category` tương ứng.

**Hiển thị danh sách sản phẩm:**

`FlatList` được sử dụng để hiển thị các sản phẩm theo dạng hai cột. Mỗi sản phẩm được truyền vào `ProductCard` để tạo giao diện thống nhất.

**Thêm sản phẩm vào giỏ hàng:**

```javascript
const handleAddToCart = (product) => {
  dispatch(addToCart(product));
};
```

Khi người dùng nhấn nút thêm vào giỏ, hàm gửi action `addToCart` cùng thông tin sản phẩm đến Redux để cập nhật dữ liệu.

### 5.12. File screens/DetailScreen.js

Đây là màn hình hiển thị chi tiết sản phẩm.

Màn hình nhận thông tin sản phẩm được chọn từ `App.js` thông qua props `product`.

Component `ProductDetail` được sử dụng để hiển thị nội dung chi tiết. Phía dưới màn hình có nút mở giỏ hàng và nút thêm sản phẩm.

Khi nhấn thêm sản phẩm, chương trình sử dụng:

```javascript
dispatch(addToCart(product));
```

Sau đó sử dụng `Alert.alert()` để thông báo và đưa ra lựa chọn tiếp tục mua sắm hoặc xem giỏ hàng.

### 5.13. File screens/CartScreen.js

Đây là màn hình quản lý giỏ hàng và tính toán giá trị đơn hàng.

**Lấy dữ liệu từ Redux:**

```javascript
const cartItems = useSelector(
  (state) => state.cart.items
);
```

**Tính tổng số lượng:**

```javascript
const totalQuantity = cartItems.reduce(
  (total, item) => total + item.quantity,
  0
);
```

`reduce()` duyệt qua các sản phẩm trong giỏ và cộng số lượng của từng sản phẩm để tạo ra tổng số lượng.

**Tính tổng tiền:**

```javascript
const totalPrice = cartItems.reduce(
  (total, item) =>
    total + item.price * item.quantity,
  0
);
```

Đoạn code tính thành tiền của từng sản phẩm rồi cộng lại để có tổng giá trị giỏ hàng.

Màn hình sử dụng `FlatList` để hiển thị danh sách sản phẩm. Mỗi dòng được tạo bằng component `CartItem`.

Khi người dùng nhấn tăng, giảm hoặc xóa, `dispatch()` sẽ gửi action tương ứng đến Redux.

Cuối màn hình, `CartSummary` hiển thị tổng số lượng và tổng tiền. Khu vực này được bố trí riêng bên dưới danh sách sản phẩm để người dùng dễ theo dõi khi cuộn giỏ hàng.

Nếu không có sản phẩm, màn hình hiển thị thông báo giỏ hàng trống và nút tiếp tục mua sắm.

### 5.14. File screens/CheckoutScreen.js

Đây là màn hình kiểm tra và xác nhận đơn hàng.

Màn hình lấy dữ liệu từ Redux để tính tổng số lượng và tổng tiền, sau đó hiển thị cho người dùng kiểm tra trước khi đặt hàng.

Biến trạng thái:

```javascript
const [orderSuccess, setOrderSuccess] = useState(false);
```

được sử dụng để xác định đơn hàng đã được xác nhận hay chưa.

Khi nhấn nút xác nhận, hàm `handleConfirm()` kiểm tra giỏ hàng. Nếu giỏ hàng có sản phẩm, chương trình gọi:

```javascript
dispatch(clearCart());
setOrderSuccess(true);
```

`clearCart()` xóa toàn bộ dữ liệu giỏ hàng trong Redux. `setOrderSuccess(true)` chuyển giao diện sang trạng thái đặt hàng thành công.

Đây là cách mô phỏng quá trình hoàn tất một đơn hàng mà không cần kết nối hệ thống thanh toán thật.

## 6. Cách hoạt động của Redux trong ứng dụng

Trong bài tập này, Redux được sử dụng để quản lý dữ liệu giỏ hàng xuyên suốt các màn hình.

Quá trình hoạt động cơ bản:

```text
Người dùng thao tác trên giao diện
             |
             v
       dispatch(action)
             |
             v
        cartSlice.js
             |
             v
       Cập nhật Redux
             |
             v
       Redux Store
             |
             v
       useSelector()
             |
             v
      Giao diện tự cập nhật
```

Ví dụ khi người dùng thêm một sản phẩm:

1. Người dùng nhấn nút thêm vào giỏ hàng.
2. Component gọi `dispatch(addToCart(product))`.
3. Reducer `addToCart` trong `cartSlice.js` xử lý dữ liệu.
4. Redux Store cập nhật danh sách sản phẩm.
5. Các component sử dụng `useSelector()` nhận dữ liệu mới.
6. Số lượng trên biểu tượng giỏ hàng và thông tin giỏ hàng được cập nhật.

Nhờ cách quản lý tập trung này, dữ liệu giỏ hàng không bị tách rời giữa trang chủ, chi tiết sản phẩm và màn hình giỏ hàng.

## 7. Giao diện ứng dụng

Ứng dụng sử dụng phong cách thiết kế cửa hàng thú cưng hiện đại, với tông màu xanh lá kết hợp nền kem và màu cam đất làm điểm nhấn.

Các màn hình được thiết kế thống nhất về màu sắc, kiểu chữ, nút bấm và cách trình bày sản phẩm.

**Các ảnh chụp màn hình minh họa:**

### Ảnh 1. Trang chủ

![Trang chủ PAW HOUSE](screenshots/01-trang-chu.png)

### Ảnh 2. Danh mục sản phẩm

![Danh mục sản phẩm](screenshots/02-danh-muc.png)

### Ảnh 3. Chi tiết sản phẩm

![Chi tiết sản phẩm](screenshots/03-chi-tiet.png)

### Ảnh 4. Thêm sản phẩm vào giỏ hàng

![Thêm sản phẩm vào giỏ hàng](screenshots/04-them-gio-hang.png)

### Ảnh 5. Giỏ hàng

![Màn hình giỏ hàng](screenshots/05-gio-hang.png)

### Ảnh 6. Điều chỉnh số lượng

![Điều chỉnh số lượng sản phẩm](screenshots/06-dieu-chinh-so-luong.png)

### Ảnh 7. Xác nhận đơn hàng

![Xác nhận đơn hàng](screenshots/07-xac-nhan-don.png)

### Ảnh 8. Đặt hàng thành công

![Đặt hàng thành công](screenshots/08-dat-hang-thanh-cong.png)

## 8. Hướng dẫn chạy ứng dụng

Ứng dụng được xây dựng và chạy thử bằng Expo Snack.

Các bước thực hiện:

1. Mở đường dẫn Expo Snack của dự án.
2. Chờ các thư viện được tải và cài đặt.
3. Kiểm tra mã nguồn trong các thư mục.
4. Chọn thiết bị chạy thử phù hợp.
5. Sử dụng ứng dụng và kiểm tra các chức năng.

**Link chạy thử Expo Snack:**

https://snack.expo.dev/@tiendatkh79/shoppingapp

## 9. Kết quả đạt được

Sau khi hoàn thành bài tập, em đã xây dựng được ứng dụng mua sắm thú cưng PAW HOUSE với các chức năng cơ bản theo yêu cầu.

Qua quá trình thực hiện, em hiểu rõ hơn về:

- Cách tổ chức dự án React Native theo từng thư mục.
- Cách tạo và sử dụng component để tái sử dụng giao diện.
- Cách truyền dữ liệu giữa các component bằng props.
- Cách sử dụng `useState` để quản lý trạng thái giao diện.
- Cách sử dụng `useSelector` để lấy dữ liệu từ Redux Store.
- Cách sử dụng `useDispatch` để gửi action cập nhật dữ liệu.
- Cách sử dụng Redux Toolkit để quản lý giỏ hàng tập trung.
- Cách sử dụng `map()`, `filter()` và `reduce()` trong xử lý dữ liệu.
- Cách xây dựng chức năng thêm, xóa và thay đổi số lượng sản phẩm.

## 10. Thông tin bài nộp

- **Tên ứng dụng:** PAW HOUSE – Modern Pet Store
- **Tên dự án:** ShoppingApp
- **Bài tập:** Bài 10 – Xây dựng ứng dụng giỏ hàng bằng Redux
- **Sinh viên:** Võ Tiến Đạt
- **Lớp:** CĐ-CNTT18B
- **Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang

**GitHub:** https://github.com/datvokh79/React-Native

**Expo Snack:** https://snack.expo.dev/@tiendatkh79/shoppingapp

---
