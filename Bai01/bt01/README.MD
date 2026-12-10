
# BÀI THỰC HÀNH: XÂY DỰNG VÀ KẾT HỢP COMPONENT TRONG REACT NATIVE

## 1. Thông tin sinh viên

- **Họ và tên:** Võ Tiến Đạt
- **Mã sinh viên:** CDCNTT18B09
- **Lớp:** CĐ-CNTT18B
- **Môn học:** Lập trình thiết bị di động

## 2. Giới thiệu bài thực hành

Bài thực hành này giúp em làm quen với cách tạo và sử dụng Component trong React Native.

Nội dung chính là xây dựng bốn Component gồm `Home`, `Header`, `Main` và `Footer`, sau đó kết hợp chúng để tạo thành giao diện hoàn chỉnh.

Bài tập được thực hiện theo hai cách khác nhau để hiểu rõ cách tổ chức Component trong một tập tin và cách chia Component thành nhiều tập tin riêng biệt.

## 3. Nội dung thực hiện

### Cách 1: Tạo các Component trong cùng một tập tin

- Tạo bốn Component `Home`, `Main`, `Header`, `Footer` trong file `App.js`.
- Sử dụng các Component con bên trong Component `Home`.
- Xuất `Home` bằng `export default` để ứng dụng có thể hiển thị.

### Cách 2: Tách Component thành các tập tin riêng

- Tạo từng file JavaScript cho `Home`, `Main`, `Header`, `Footer`.
- Sử dụng `export` và `import` để kết nối các Component.
- Gọi Component `Home` trong file `App.js`.

## 4. Cấu trúc thư mục

```text
BaiTap/
│
├── README.md
│
├── Cach1/
│   ├── App.js
│   └── README.md
│
└── Cach2/
    ├── App.js
    ├── README.md
    │
    └── components/
        ├── Home.js
        ├── Header.js
        ├── Main.js
        └── Footer.js
```

## 5. Kết quả đạt được

Sau khi hoàn thành, ứng dụng hiển thị lần lượt ba khu vực:

- HEADER
- MAIN
- FOOTER

Cả hai cách đều tạo được giao diện thông qua việc kết hợp các Component trong React Native.

## 6. Kiến thức rút ra

Qua bài thực hành, em hiểu được:

- Cách khai báo Component dạng Function Component.
- Cách sử dụng Class Component với `Component` và phương thức `render()`.
- Cách kết hợp nhiều Component trong một Component cha.
- Cách sử dụng `export` và `import` khi chia mã nguồn thành nhiều tập tin.
- Sự khác nhau giữa việc viết toàn bộ mã nguồn trong một file và tổ chức thành nhiều file riêng.

## 7. Tài liệu tham khảo

- Hướng dẫn bài thực hành: https://hoctructuyencntt.github.io/ReactNative/Huong%20dan%20Bai01_TH01.pdf
- Tài liệu React Native: https://reactnative.dev/
