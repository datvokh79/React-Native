# CÁCH 1: TẠO CÁC COMPONENT TRONG CÙNG MỘT TẬP TIN

## 1. Giới thiệu

Ở cách thực hiện thứ nhất, em xây dựng bốn Component gồm `Home`, `Header`, `Main` và `Footer` trực tiếp trong cùng một tập tin `App.js`.

Cách làm này giúp em hiểu được cách khai báo Component và cách một Component cha sử dụng các Component con trong React Native.

## 2. Các Component được sử dụng

| Component | Chức năng |
|---|---|
| `Header` | Hiển thị phần đầu |
| `Main` | Hiển thị phần nội dung chính |
| `Footer` | Hiển thị phần cuối |
| `Home` | Kết hợp ba Component trên |

## 3. Cách hoạt động

Component `Home` đóng vai trò là Component cha. Bên trong phương thức `render()`, em gọi lần lượt ba Component con:

```jsx
<View>
  <Header />
  <Main />
  <Footer />
</View>
```

Sau đó sử dụng `export default Home` để xuất Component chính cho ứng dụng.

## 4. Cấu trúc tập tin

```text
Cach1/
├── App.js
└── README.md
```

Toàn bộ mã nguồn của bốn Component được viết trong file `App.js`.

## 5. Kết quả

Sau khi chạy ứng dụng, giao diện hiển thị ba khu vực theo thứ tự:

1. HEADER
2. MAIN
3. FOOTER

## 6. Kiến thức rút ra

Qua cách thực hiện này, em hiểu được cách tạo nhiều Component trong cùng một tập tin và cách sử dụng Component con bên trong Component cha.

Cách này phù hợp với ví dụ đơn giản, ít Component và dễ theo dõi khi mới bắt đầu học React Native.
