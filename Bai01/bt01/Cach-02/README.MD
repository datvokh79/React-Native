# CÁCH 2: TÁCH COMPONENT THÀNH CÁC TẬP TIN RIÊNG

## 1. Giới thiệu

Ở cách thực hiện thứ hai, em vẫn xây dựng bốn Component `Home`, `Header`, `Main` và `Footer`, nhưng thay vì viết chung trong một file, em tách mỗi Component thành một tập tin JavaScript riêng.

Sau đó sử dụng `export` và `import` để kết nối các Component với nhau.

## 2. Cấu trúc thư mục

```text
Cach2/
├── App.js
├── README.md
│
└── components/
    ├── Home.js
    ├── Header.js
    ├── Main.js
    └── Footer.js
```

## 3. Chức năng từng tập tin

| Tập tin | Chức năng |
|---|---|
| `Header.js` | Xây dựng Component Header |
| `Main.js` | Xây dựng Component Main |
| `Footer.js` | Xây dựng Component Footer |
| `Home.js` | Import và kết hợp ba Component con |
| `App.js` | Import Home để hiển thị giao diện |

## 4. Cách kết hợp các Component

Trong từng tập tin, em khai báo Component và sử dụng `export default` để có thể import ở tập tin khác.

Ví dụ trong `Home.js`:

```jsx
import React, { Component } from 'react';
import { View } from 'react-native';

import Header from './Header';
import Main from './Main';
import Footer from './Footer';

class Home extends Component {
  render() {
    return (
      <View>
        <Header />
        <Main />
        <Footer />
      </View>
    );
  }
}

export default Home;
```

Trong `App.js`, em import Component `Home`:

```jsx
import React from 'react';
import Home from './components/Home';

export default function App() {
  return <Home />;
}
```

## 5. Kết quả

Khi chạy ứng dụng, giao diện vẫn hiển thị lần lượt:

1. HEADER
2. MAIN
3. FOOTER

Kết quả tương tự Cách 1, nhưng mã nguồn được chia thành các tập tin riêng biệt.

## 6. Kiến thức rút ra

Qua cách thực hiện này, em hiểu thêm về:

- Cách tổ chức mã nguồn React Native thành nhiều tập tin.
- Cách sử dụng `export default` để xuất Component.
- Cách sử dụng `import` để gọi Component từ tập tin khác.
- Cách xây dựng Component cha để quản lý và kết hợp các Component con.

So với Cách 1, cách này giúp mã nguồn rõ ràng hơn, dễ quản lý và thuận tiện khi phát triển ứng dụng có nhiều Component.
