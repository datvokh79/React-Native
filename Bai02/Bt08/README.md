# WONDER ISLAND -- TravellingApp

## 1. Giới thiệu đề tài

**WONDER ISLAND** là ứng dụng du lịch được xây dựng bằng React Native,
lấy cảm hứng từ khu du lịch VinWonders Nha Trang trên đảo Hòn Tre.

Ứng dụng giúp người dùng khám phá các khu vực vui chơi, xem thông tin
địa điểm, lưu lại những địa điểm yêu thích và xem thông tin cá nhân.

Đây là sản phẩm thực hành môn React Native, được thực hiện với mục đích
học tập, không phải ứng dụng chính thức của VinWonders.

-   **Tên ứng dụng:** TravellingApp
-   **Tên giao diện:** WONDER ISLAND
-   **Chủ đề:** Khám phá du lịch VinWonders Nha Trang
-   **Công nghệ:** React Native, JavaScript
-   **Môi trường thực hiện:** Expo Snack
-   **Phong cách giao diện:** Luxury Resort, Light Mode
-   **Expo Snack:** https://snack.expo.dev/@tiendatkh79/travellingapp

## 2. Mục tiêu thực hiện

Thông qua bài tập này, em thực hành cách xây dựng ứng dụng di động có
nhiều màn hình và tổ chức giao diện thành các thành phần riêng biệt.

Các nội dung chính đã thực hiện:

-   Xây dựng giao diện trang chủ có banner giới thiệu.
-   Hiển thị danh sách ít nhất 6 địa điểm du lịch.
-   Tạo chức năng xem chi tiết địa điểm.
-   Xây dựng màn hình danh sách yêu thích.
-   Tạo màn hình thông tin cá nhân.
-   Sử dụng Bottom Tab Navigation để chuyển đổi các màn hình chính.
-   Sử dụng Drawer Navigation để tạo menu chức năng.
-   Sử dụng Stack Navigation để mở màn hình chi tiết.
-   Sử dụng FlatList để hiển thị danh sách.
-   Tách giao diện thành các Components nhằm thuận tiện cho việc quản lý
    và chỉnh sửa.

## 3. Công nghệ và thư viện sử dụng

  Công nghệ               Mục đích
  ----------------------- -----------------------------------------------
  React Native            Xây dựng giao diện ứng dụng di động
  JavaScript              Xử lý logic và dữ liệu
  Expo                    Chạy và kiểm tra ứng dụng
  React Navigation        Quản lý điều hướng giữa các màn hình
  Bottom Tab Navigation   Tạo thanh điều hướng phía dưới
  Drawer Navigation       Tạo menu trượt bên cạnh
  Stack Navigation        Điều hướng giữa trang chính và trang chi tiết
  FlatList                Hiển thị danh sách địa điểm
  StyleSheet              Quản lý định dạng giao diện
  useState                Quản lý trạng thái dữ liệu trong component

## 4. Cấu trúc thư mục dự án

``` text
TravellingApp/
│
├── App.js
│
├── navigation/
│   ├── AppNavigator.js
│   ├── DrawerNavigator.js
│   ├── TabNavigator.js
│   └── StackNavigator.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── FavoriteScreen.js
│   ├── ProfileScreen.js
│   ├── DetailScreen.js
│   ├── AboutScreen.js
│   ├── SettingsScreen.js
│   └── ContactScreen.js
│
├── components/
│   ├── TravelHeader.js
│   ├── DestinationCard.js
│   ├── CategoryList.js
│   ├── FavoriteCard.js
│   └── ProfileInfo.js
│
├── data/
│   └── destinations.js
│
├── styles/
│   └── colors.js
│
└── assets/
    ├── banner.jpg
    ├── fairy_land.jpg
    ├── festive_hill.jpg
    ├── kings_garden.jpg
    ├── world_garden.jpg
    ├── sea_world.jpg
    └── tropical_paradise.jpg
```

### Giải thích cấu trúc

-   **App.js:** File khởi chạy ứng dụng và gọi hệ thống điều hướng
    chính.
-   **navigation/:** Chứa các file thiết lập điều hướng giữa những màn
    hình.
-   **screens/:** Chứa các màn hình chính và màn hình chức năng.
-   **components/:** Chứa các thành phần giao diện được tách riêng để
    tái sử dụng.
-   **data/:** Lưu trữ dữ liệu địa điểm du lịch.
-   **styles/:** Quản lý màu sắc và các thiết lập giao diện dùng chung.
-   **assets/:** Lưu hình ảnh banner và hình ảnh các địa điểm.

## 5. Mô tả chức năng ứng dụng

### 5.1. Trang chủ -- HomeScreen

Trang chủ là màn hình đầu tiên khi mở ứng dụng.

Các thành phần chính:

-   Thanh tiêu đề WONDER ISLAND.
-   Banner giới thiệu khu du lịch.
-   Danh sách các khu vực khám phá.
-   Thẻ thông tin từng địa điểm.
-   Nút mở menu điều hướng.

Trang chủ sử dụng FlatList để hiển thị các địa điểm từ dữ liệu trong
`data/destinations.js`.

### 5.2. Danh sách địa điểm

Ứng dụng xây dựng dữ liệu gồm 6 khu vực:

1.  Fairy Land -- Thế giới cổ tích.
2.  Festive Hill -- Đồi lễ hội.
3.  King's Garden -- Vườn thú.
4.  World Garden -- Đồi vạn hoa.
5.  Sea World -- Thế giới đại dương.
6.  Tropical Paradise -- Thiên đường nhiệt đới.

Mỗi địa điểm có thông tin riêng như mã định danh, tên, mô tả, hình ảnh
và nội dung giới thiệu.

### 5.3. Chi tiết địa điểm -- DetailScreen

Khi người dùng chọn một địa điểm trên trang chủ, ứng dụng chuyển đến màn
hình chi tiết.

Màn hình hiển thị hình ảnh, tên địa điểm, nội dung giới thiệu và chức
năng thêm hoặc bỏ địa điểm khỏi danh sách yêu thích.

Dữ liệu được truyền từ màn hình danh sách sang màn hình chi tiết thông
qua tham số điều hướng.

### 5.4. Yêu thích -- FavoriteScreen

Màn hình này hiển thị những địa điểm mà người dùng đã lưu.

Người dùng có thể:

-   Xem danh sách địa điểm đã yêu thích.
-   Chọn địa điểm để xem chi tiết.
-   Bỏ yêu thích địa điểm.
-   Xem thông báo khi danh sách chưa có địa điểm nào.

Dữ liệu yêu thích được quản lý bằng useState trong hệ thống điều hướng
chính và truyền xuống các màn hình thông qua props.

### 5.5. Cá nhân -- ProfileScreen

Màn hình cá nhân hiển thị thông tin người dùng và được xây dựng bằng
component ProfileInfo.

### 5.6. Giới thiệu -- AboutScreen

Giới thiệu mục đích xây dựng ứng dụng, chủ đề du lịch và thông tin dự
án.

### 5.7. Cài đặt -- SettingsScreen

Hiển thị các tùy chọn cài đặt giao diện và thông báo. Các công tắc được
xử lý bằng trạng thái trong React Native.

### 5.8. Liên hệ -- ContactScreen

Hiển thị thông tin liên hệ và nội dung giới thiệu về sản phẩm thực hành.

## 6. Giải thích các thành phần điều hướng

### 6.1. App.js và AppNavigator.js

Đây là phần thiết lập hệ thống điều hướng tổng thể của ứng dụng.

App.js sử dụng NavigationContainer để quản lý trạng thái điều hướng.
AppNavigator chịu trách nhiệm quản lý dữ liệu yêu thích và gọi
DrawerNavigator.

**Dòng code tiêu biểu:**

``` jsx
<NavigationContainer>
  <AppNavigator />
</NavigationContainer>
```

Giải thích:

-   `NavigationContainer`: Là thành phần bao bọc hệ thống điều hướng của
    ứng dụng.
-   `AppNavigator`: Là component điều hướng chính.
-   Các màn hình được đặt bên trong hệ thống này có thể sử dụng React
    Navigation để chuyển đổi qua lại.

### 6.2. DrawerNavigator.js

Drawer Navigation tạo menu trượt từ cạnh màn hình.

Trong ứng dụng, menu gồm các chức năng:

-   Trang chủ.
-   Giới thiệu ứng dụng.
-   Cài đặt.
-   Liên hệ.

**Dòng code tiêu biểu:**

``` jsx
const Drawer = createDrawerNavigator();
```

Giải thích:

-   `createDrawerNavigator()` tạo đối tượng điều hướng dạng Drawer.
-   Đối tượng `Drawer` được sử dụng để khai báo các màn hình trong menu.

**Khai báo màn hình:**

``` jsx
<Drawer.Screen
  name="About"
  component={AboutScreen}
/>
```

Giải thích:

-   `Drawer.Screen` khai báo một màn hình trong Drawer.
-   `name` là tên route được sử dụng khi điều hướng.
-   `component` xác định component sẽ hiển thị khi người dùng chọn mục
    đó.

**Tùy chỉnh nội dung Drawer:**

``` jsx
<DrawerContentScrollView {...props}>
  <DrawerItemList {...props} />
</DrawerContentScrollView>
```

Giải thích:

-   `DrawerContentScrollView` tạo vùng nội dung menu có thể cuộn.
-   `{...props}` truyền các thuộc tính điều hướng cần thiết.
-   `DrawerItemList` hiển thị danh sách các mục Drawer đã khai báo.

Ngoài ra, ứng dụng sử dụng `DrawerItem` để tạo mục Trang chủ riêng. Khi
người dùng chọn mục này, hàm `goHome()` sẽ điều hướng về màn hình Home
bên trong hệ thống Stack và Tab.

### 6.3. TabNavigator.js

Bottom Tab Navigation tạo thanh điều hướng phía dưới màn hình.

Ba mục chính gồm:

-   Home.
-   Favorites.
-   Profile.

**Dòng code tiêu biểu:**

``` jsx
<Tab.Screen
  name="Home"
  component={HomeScreen}
/>
```

Giải thích:

-   `Tab.Screen` khai báo một màn hình trong thanh điều hướng.
-   `name` là tên route.
-   `component` là màn hình được hiển thị khi chọn tab.

Việc sử dụng Tab Navigation giúp người dùng chuyển đổi nhanh giữa các
chức năng chính.

### 6.4. StackNavigator.js

Stack Navigation được sử dụng để điều hướng từ màn hình chính đến màn
hình chi tiết địa điểm.

**Dòng code tiêu biểu:**

``` jsx
<Stack.Screen
  name="MainTabs"
  component={TabNavigator}
/>
```

Giải thích:

-   `Stack.Screen` khai báo một màn hình trong Stack.
-   `MainTabs` là route chứa thanh điều hướng phía dưới.
-   `TabNavigator` quản lý ba màn hình Home, Favorites và Profile.

Khi chọn một địa điểm, ứng dụng sử dụng `navigation.navigate()` để mở
DetailScreen và truyền dữ liệu địa điểm cần hiển thị.

## 7. Giải thích các Components

Ứng dụng được chia thành 5 component chính để tránh viết toàn bộ giao
diện trong một file.

### 7.1. TravelHeader.js

Component hiển thị phần tiêu đề ứng dụng, tên thương hiệu và các thao
tác điều hướng liên quan.

Việc tách phần Header thành component riêng giúp có thể sử dụng lại ở
những màn hình cần thiết.

### 7.2. DestinationCard.js

Component hiển thị thông tin tóm tắt của một địa điểm.

Các thông tin gồm hình ảnh, tên địa điểm, mô tả và thao tác chọn địa
điểm.

Component nhận dữ liệu thông qua props, nhờ đó có thể sử dụng cùng một
giao diện cho nhiều địa điểm khác nhau.

### 7.3. CategoryList.js

Component hiển thị danh sách các nhóm hoặc khu vực khám phá.

Việc tách danh sách thành component riêng giúp quản lý giao diện và nội
dung thuận tiện hơn.

### 7.4. FavoriteCard.js

Component hiển thị từng địa điểm trong danh sách yêu thích.

Có thể tái sử dụng cách hiển thị thông tin địa điểm nhưng được điều
chỉnh cho phù hợp với màn hình yêu thích.

### 7.5. ProfileInfo.js

Component hiển thị thông tin cá nhân như tên, mô tả và các nội dung liên
quan đến người dùng.

## 8. Giải thích các kỹ thuật lập trình đã sử dụng

### 8.1. useState

`useState` được sử dụng để lưu trữ và cập nhật trạng thái trong
component.

Ví dụ:

``` jsx
const [favorites, setFavorites] = useState([]);
```

Giải thích:

-   `favorites`: Biến chứa danh sách địa điểm yêu thích.
-   `setFavorites`: Hàm cập nhật danh sách yêu thích.
-   `useState([])`: Khởi tạo danh sách yêu thích ban đầu là một mảng
    rỗng.

Khi người dùng thêm hoặc bỏ yêu thích, trạng thái được cập nhật và giao
diện sẽ hiển thị theo dữ liệu mới.

### 8.2. FlatList

FlatList được sử dụng để hiển thị danh sách địa điểm.

Ví dụ:

``` jsx
<FlatList
  data={destinations}
  renderItem={({ item }) => (
    <DestinationCard item={item} />
  )}
  keyExtractor={(item) => item.id}
/>
```

Giải thích:

-   `data`: Nhận danh sách dữ liệu cần hiển thị.
-   `renderItem`: Xác định giao diện của từng phần tử trong danh sách.
-   `item`: Đại diện cho một địa điểm.
-   `DestinationCard`: Component hiển thị thông tin địa điểm.
-   `keyExtractor`: Tạo khóa định danh riêng cho mỗi phần tử.

Sử dụng FlatList giúp quản lý danh sách thuận tiện và tối ưu việc hiển
thị các phần tử.

### 8.3. Props

Props được sử dụng để truyền dữ liệu từ component cha xuống component
con.

Ví dụ:

``` jsx
<DestinationCard item={item} />
```

Trong ví dụ trên, dữ liệu của một địa điểm được truyền vào component
DestinationCard thông qua thuộc tính `item`.

Nhờ đó, một component có thể sử dụng để hiển thị nhiều dữ liệu khác nhau
mà không cần viết lại giao diện.

### 8.4. StyleSheet và Flexbox

React Native sử dụng StyleSheet để quản lý thuộc tính giao diện.

Ví dụ:

``` jsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
});
```

Giải thích:

-   `StyleSheet.create()`: Tạo đối tượng chứa các kiểu giao diện.
-   `flex: 1`: Cho phép component mở rộng để chiếm phần không gian phù
    hợp.
-   `padding: 20`: Tạo khoảng cách bên trong.
-   `backgroundColor`: Thiết lập màu nền.

Flexbox được sử dụng thông qua các thuộc tính như `flexDirection`,
`justifyContent`, `alignItems` và `gap` để sắp xếp các thành phần trên
màn hình.

### 8.5. Navigation và truyền dữ liệu

Ví dụ:

``` jsx
navigation.navigate('Detail', {
  item: item,
});
```

Giải thích:

-   `navigation.navigate()`: Chuyển sang màn hình khác.
-   `'Detail'`: Tên route của màn hình đích.
-   `item`: Dữ liệu địa điểm được truyền sang màn hình chi tiết.

Tại màn hình DetailScreen, dữ liệu được nhận thông qua `route.params`.

## 9. Thiết kế giao diện

Ứng dụng sử dụng phong cách sáng, lấy cảm hứng từ không gian nghỉ dưỡng
và biển đảo Nha Trang.

Các màu sắc chính:

  Màu sắc     Mã màu    Vai trò
  ----------- --------- ---------------------
  Ocean       #087F9C   Màu chủ đạo
  Deep Navy   #123B50   Tiêu đề và nội dung
  Aqua        #52D6C7   Màu nhấn
  Coral       #FF8066   Điểm nhấn giao diện
  Sand        #FFF3DF   Nền trang trí
  White       #FFFFFF   Nền chính

Các hình ảnh được lưu trong thư mục assets và sử dụng thông qua
`require()` để hiển thị trong ứng dụng.

## 10. Hướng dẫn chạy ứng dụng

1.  Truy cập đường dẫn Expo Snack của dự án.
2.  Chờ Expo tải các thư viện cần thiết.
3.  Kiểm tra ứng dụng trên màn hình Preview.
4.  Có thể sử dụng Expo Go để chạy ứng dụng trên điện thoại nếu môi
    trường và cấu hình hỗ trợ.

**Link Expo Snack:** https://snack.expo.dev/@tiendatkh79/travellingapp

## 11. Hình ảnh giao diện ứng dụng

Các ảnh dưới đây được lưu trong thư mục `screenshots/` của dự án. Tên
ảnh trong README cần trùng khớp với tên file thực tế trên GitHub.

### 11.1. Trang chủ

![Trang chủ WONDER ISLAND](screenshots/01-HomeScreen.png)

### 11.2. Danh sách địa điểm

![Danh sách địa điểm](screenshots/02-danh-sach.png)

### 11.3. Chi tiết địa điểm

![Chi tiết địa điểm](screenshots/03-DetailScreen.png)

### 11.4. Danh sách yêu thích

![Danh sách yêu thích](screenshots/04-FavoriteScreen.png)

### 11.5. Thông tin cá nhân

![Thông tin cá nhân](screenshots/05-ProfileScreen.png)

### 11.6. Menu điều hướng Drawer

![Menu Drawer](screenshots/06-menudrawer.png)

### 11.7. Giới thiệu ứng dụng

![Giới thiệu ứng dụng](screenshots/07-AboutScreen.png)

### 11.8. Cài đặt

![Màn hình cài đặt](screenshots/08-SettingsScreen.png)

### 11.9. Liên hệ

![Màn hình liên hệ](screenshots/09-ContactScreen.png)

## 12. Hình ảnh minh chứng các Components

Các hình ảnh sau minh họa những component được tách riêng trong thư mục
`components/`.

### 12.1. TravelHeader

![TravelHeader](screenshots/10-TravelHeader.png)

### 12.2. DestinationCard

![DestinationCard](screenshots/11-DestinationCard.png)

### 12.3. CategoryList

![CategoryList](screenshots/12-CategoryList.png)

### 12.4. FavoriteCard

![FavoriteCard](screenshots/13-FavoriteCard.png)

### 12.5. ProfileInfo

![ProfileInfo](screenshots/14-ProfileInfo.png)

## 13. Kết quả đạt được

Sau khi thực hiện bài tập, em đã xây dựng được ứng dụng du lịch WONDER
ISLAND với các chức năng chính:

-   Có nhiều màn hình và hệ thống điều hướng.
-   Hiển thị danh sách 6 địa điểm du lịch.
-   Xem thông tin chi tiết từng địa điểm.
-   Thêm và bỏ địa điểm yêu thích.
-   Có màn hình cá nhân.
-   Có menu Drawer gồm các chức năng bổ sung.
-   Sử dụng các component riêng biệt để tổ chức giao diện.
-   Áp dụng FlatList, Flexbox, useState và React Navigation.

Qua bài tập, em hiểu rõ hơn cách tổ chức cấu trúc dự án React Native,
cách truyền dữ liệu giữa các component và cách xây dựng hệ thống điều
hướng nhiều cấp.

## 14. Thông tin bài nộp

-   **Tên bài:** Bài 8 -- TravellingApp
-   **Tên ứng dụng:** WONDER ISLAND
-   **Sinh viên thực hiện:** Võ Tiến Đạt
-   **Lớp:** CĐ-CNTT18B
-   **Mã sinh viên:** CDCNTT18B09
-   **Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang
-   **GitHub:** https://github.com/datvokh79/React-Native
-   **Expo Snack:** https://snack.expo.dev/@tiendatkh79/travellingapp

------------------------------------------------------------------------