# BÀI TẬP 9 – FLASHCARD HỌC TỪ VỰNG

## 1. Giới thiệu

**Tên ứng dụng:** FlashCardApp  
**Link Expo Snack:** https://snack.expo.dev/@tiendatkh79/flashcardapp

FlashCardApp là ứng dụng học từ vựng tiếng Anh bằng phương pháp Flashcard, được xây dựng bằng React Native.

Ứng dụng giúp người học ghi nhớ từ vựng thông qua các thẻ học có hình minh họa. Mỗi thẻ bao gồm từ tiếng Anh, nghĩa tiếng Việt và nội dung liên quan. Người dùng có thể nhấn vào thẻ để lật mặt sau, xem nghĩa của từ và tự đánh giá mức độ ghi nhớ.

Ứng dụng gồm 3 bộ từ vựng:

- **Magic:** Thế giới phép thuật.
- **Food:** Thế giới đồ ăn.
- **Ocean:** Thế giới đại dương.

Mỗi bộ gồm 10 từ vựng, có hình minh họa và nội dung học tập riêng.

## 2. Chức năng của ứng dụng

### 2.1. Màn hình bộ sưu tập

- Hiển thị danh sách 3 bộ từ vựng.
- Mỗi bộ có tên, mô tả, hình minh họa và màu sắc riêng.
- Hiển thị số lượng thẻ đã ghi nhớ.
- Nhấn vào một bộ từ để bắt đầu học.

### 2.2. Màn hình học từ vựng

- Hiển thị từng thẻ từ vựng.
- Nhấn vào thẻ để lật và xem nghĩa tiếng Việt.
- Có nút chuyển đến thẻ trước và thẻ tiếp theo.
- Có thanh hiển thị tiến độ học.
- Có hai lựa chọn đánh dấu:
  - Đã nhớ.
  - Cần ôn tập.
- Có hiệu ứng chuyển thẻ bằng Animated API.

### 2.3. Màn hình kết quả

Sau khi hoàn thành một bộ từ, ứng dụng hiển thị:

- Tổng số từ đã học.
- Số từ đã nhớ.
- Số từ cần ôn tập.
- Nút học lại bộ từ.
- Nút quay về màn hình bộ sưu tập.

## 3. Công nghệ sử dụng

| Công nghệ | Công dụng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng di động. |
| JavaScript | Xử lý dữ liệu và chức năng ứng dụng. |
| React Hooks | Quản lý trạng thái và vòng đời component. |
| Animated API | Tạo hiệu ứng chuyển động cho thẻ học. |
| StyleSheet | Thiết lập giao diện và bố cục. |
| Expo Snack | Viết, chạy và kiểm tra ứng dụng. |

## 4. Cấu trúc thư mục

```text
FlashCardApp/
│
├── App.js
│
├── screens/
│   ├── DeckScreen.js
│   ├── StudyScreen.js
│   └── ResultScreen.js
│
├── components/
│   ├── DeckCard.js
│   ├── Flashcard.js
│   ├── ProgressBar.js
│   ├── StudyControls.js
│   └── ResultSummary.js
│
├── data/
│   ├── decks.js
│   └── vocabulary.js
│
├── styles/
│   └── colors.js
│
├── assets/
│   ├── magic/
│   ├── food/
│   ├── ocean/
│   └── banner-bow.png
│
└── screenshots/
    ├── 01-bo-suu-tap.png
    ├── 02-the-mat-truoc.png
    ├── 03-the-mat-sau.png
    ├── 04-danh-dau-tu-vung.png
    └── 05-ket-qua.png
```

## 5. Giải thích các file và đoạn code chính

### 5.1. File App.js

Đây là file chính của ứng dụng, có nhiệm vụ quản lý màn hình hiện tại, bộ từ đang chọn và kết quả học tập.

**Import các màn hình:**

```javascript
import React, { useState } from 'react';
import { StatusBar } from 'react-native';

import DeckScreen from './screens/DeckScreen';
import StudyScreen from './screens/StudyScreen';
import ResultScreen from './screens/ResultScreen';
```

- `React`: Sử dụng thư viện React để xây dựng ứng dụng.
- `useState`: Tạo và quản lý trạng thái.
- `StatusBar`: Điều chỉnh thanh trạng thái của thiết bị.
- Ba dòng import cuối dùng để kết nối các màn hình với file chính.

**Khai báo trạng thái:**

```javascript
const [screen, setScreen] = useState('decks');
const [selectedDeck, setSelectedDeck] = useState(null);
const [result, setResult] = useState(null);
```

- `screen`: Xác định màn hình đang hiển thị.
- `selectedDeck`: Lưu bộ từ mà người dùng đã chọn.
- `result`: Lưu kết quả sau khi hoàn thành việc học.

**Hàm mở bộ từ:**

```javascript
const openDeck = (deck) => {
  setSelectedDeck(deck);
  setResult(null);
  setScreen('study');
};
```

Khi người dùng chọn một bộ từ, hàm này lưu thông tin bộ từ, xóa kết quả cũ và chuyển sang màn hình học.

**Hàm hoàn thành bài học:**

```javascript
const finishStudy = (data) => {
  setResult(data);

  setRecords((previous) => ({
    ...previous,
    [selectedDeck.id]: {
      remembered: data.remembered,
    },
  }));

  setScreen('result');
};
```

Hàm nhận dữ liệu kết quả từ màn hình học, cập nhật số từ đã nhớ của bộ từ hiện tại và chuyển sang màn hình kết quả.

**Điều kiện hiển thị màn hình:**

```javascript
{screen === 'decks' && (
  <DeckScreen onSelect={openDeck} records={records} />
)}
```

Các điều kiện tương tự được sử dụng cho `StudyScreen` và `ResultScreen`. Nhờ đó, ứng dụng chỉ hiển thị màn hình tương ứng với trạng thái hiện tại.

### 5.2. File screens/DeckScreen.js

File này xây dựng màn hình bộ sưu tập.

Các component được sử dụng:

- `SafeAreaView`: Giữ nội dung trong vùng hiển thị an toàn.
- `ScrollView`: Cho phép cuộn danh sách bộ từ.
- `View`: Tạo các khu vực bố cục.
- `Text`: Hiển thị nội dung chữ.
- `Image`: Hiển thị hình minh họa.

**Hiển thị danh sách bộ từ:**

```javascript
{decks.map((deck) => (
  <DeckCard
    key={deck.id}
    item={deck}
    progress={records[deck.id]?.remembered || 0}
    onPress={() => onSelect(deck)}
  />
))}
```

- `map()`: Duyệt qua danh sách các bộ từ.
- `key`: Xác định riêng từng phần tử.
- `item`: Truyền dữ liệu của bộ từ vào DeckCard.
- `progress`: Truyền số từ đã nhớ.
- `onPress`: Gọi hàm chọn bộ từ khi người dùng nhấn vào thẻ.

### 5.3. File screens/StudyScreen.js

Đây là màn hình thực hiện chức năng học từ vựng.

**Lấy dữ liệu từ vựng:**

```javascript
const words = vocabulary[deck.id] || [];
```

Lấy danh sách từ vựng dựa trên ID của bộ từ đang học. Nếu không có dữ liệu thì sử dụng mảng rỗng.

**Quản lý trạng thái:**

```javascript
const [index, setIndex] = useState(0);
const [flipped, setFlipped] = useState(false);
const [answers, setAnswers] = useState({});
```

- `index`: Vị trí thẻ đang học.
- `flipped`: Xác định mặt trước hay mặt sau của thẻ đang hiển thị.
- `answers`: Lưu trạng thái ghi nhớ của từng từ.

**Lấy từ vựng hiện tại:**

```javascript
const currentWord = words[index];
const currentAnswer = answers[currentWord?.id];
```

Lấy từ vựng theo vị trí hiện tại và kiểm tra trạng thái học của từ đó.

**Đếm số từ đã nhớ:**

```javascript
const rememberedCount = Object.values(answers)
  .filter((value) => value === 'remembered').length;
```

`Object.values()` lấy các giá trị trong đối tượng answers. `filter()` lọc những từ được đánh dấu là đã nhớ. `length` trả về số lượng từ tìm được.

Số từ cần ôn tập được tính tương tự với giá trị `review`.

**Tạo hiệu ứng chuyển thẻ:**

```javascript
const slide = useRef(new Animated.Value(0)).current;
```

`useRef` giữ tham chiếu đến giá trị hoạt ảnh. `Animated.Value(0)` tạo giá trị ban đầu cho hiệu ứng chuyển động.

```javascript
Animated.sequence([
  Animated.timing(slide, {
    toValue: nextIndex > index ? -35 : 35,
    duration: 120,
    useNativeDriver: true,
  }),
  Animated.timing(slide, {
    toValue: 0,
    duration: 220,
    useNativeDriver: true,
  }),
]).start();
```

- `Animated.sequence()`: Chạy lần lượt nhiều hiệu ứng.
- `Animated.timing()`: Tạo chuyển động theo thời gian.
- `toValue`: Giá trị đích của chuyển động.
- `duration`: Thời gian thực hiện hiệu ứng.
- `useNativeDriver`: Sử dụng trình điều khiển hoạt ảnh gốc khi có thể.
- `start()`: Bắt đầu chạy hiệu ứng.

**Cập nhật trạng thái học:**

```javascript
const updateAnswer = (status) => {
  setAnswers((previous) => {
    const updated = { ...previous };

    if (updated[currentWord.id] === status) {
      delete updated[currentWord.id];
    } else {
      updated[currentWord.id] = status;
    }

    return updated;
  });
};
```

Hàm này cập nhật trạng thái của từ đang học. Nếu nhấn lại lựa chọn hiện tại thì trạng thái được bỏ đi. Nếu chọn trạng thái khác thì trạng thái mới được lưu lại.

**Chuyển thẻ tiếp theo:**

```javascript
const handleNext = () => {
  if (index < words.length - 1) {
    changeCard(index + 1);
  } else {
    onComplete({
      total: words.length,
      remembered: rememberedCount,
      review: reviewCount,
      answers,
    });
  }
};
```

Nếu chưa đến thẻ cuối cùng, ứng dụng chuyển sang thẻ tiếp theo. Nếu đã đến thẻ cuối, ứng dụng gửi dữ liệu kết quả sang App.js.

### 5.4. File screens/ResultScreen.js

File này hiển thị kết quả sau khi hoàn thành bộ từ.

```javascript
<ResultSummary
  total={result.total}
  remembered={result.remembered}
  review={result.review}
/>
```

Truyền tổng số từ, số từ đã nhớ và số từ cần ôn tập vào component ResultSummary.

**Chức năng học lại:**

```javascript
<TouchableOpacity
  style={styles.retryButton}
  onPress={onRetry}
>
```

Khi nhấn nút, hàm `onRetry` được gọi để quay lại màn hình học.

**Chức năng quay về bộ sưu tập:**

```javascript
<TouchableOpacity
  style={styles.homeButton}
  onPress={onHome}
>
```

Khi nhấn nút, hàm `onHome` được gọi để trở về màn hình danh sách bộ từ.

### 5.5. File components/DeckCard.js

Component này tạo thẻ đại diện cho từng bộ từ.

```javascript
const percent = item.total > 0
  ? Math.min(100, Math.round((progress / item.total) * 100))
  : 0;
```

Tính phần trăm tiến độ dựa trên số từ đã nhớ và tổng số từ. `Math.round()` làm tròn kết quả, còn `Math.min()` giới hạn tiến độ tối đa là 100%.

```javascript
<Image
  source={item.image}
  style={styles.character}
  resizeMode="contain"
/>
```

Hiển thị hình minh họa tương ứng với từng bộ từ. `resizeMode="contain"` giúp giữ nguyên tỷ lệ ảnh khi hiển thị.

### 5.6. File components/Flashcard.js

Component Flashcard đảm nhiệm chức năng hiển thị và lật thẻ từ vựng.

Các thành phần chính:

- `TouchableWithoutFeedback`: Nhận thao tác nhấn vào thẻ.
- `Animated.View`: Tạo hiệu ứng chuyển động.
- `useRef`: Lưu giá trị hoạt ảnh.
- `useEffect`: Theo dõi trạng thái lật thẻ.
- `Image`: Hiển thị hình minh họa.
- `Text`: Hiển thị từ tiếng Anh và nghĩa tiếng Việt.

Khi người dùng nhấn vào thẻ, trạng thái `flipped` thay đổi. Component dựa vào trạng thái này để hiển thị mặt trước hoặc mặt sau của thẻ.

### 5.7. File components/ProgressBar.js

Component này hiển thị thanh tiến độ học tập.

Nhận hai thuộc tính:

- `current`: Số thứ tự thẻ hiện tại.
- `total`: Tổng số thẻ trong bộ từ.

Dựa vào hai giá trị này để xác định tiến độ học và cập nhật thanh hiển thị.

### 5.8. File components/StudyControls.js

Component này chứa các nút điều khiển trong quá trình học:

- Nút quay lại thẻ trước.
- Nút chuyển sang thẻ tiếp theo.
- Nút Đã nhớ.
- Nút Cần ôn tập.

Các thuộc tính như `onPrevious`, `onNext`, `onRemember`, `onReview` được truyền từ StudyScreen để thực hiện chức năng tương ứng.

### 5.9. File components/ResultSummary.js

Component này hiển thị bảng thống kê kết quả học tập.

Nhận các thuộc tính:

- `total`: Tổng số từ.
- `remembered`: Số từ đã nhớ.
- `review`: Số từ cần ôn tập.

Dữ liệu được truyền từ ResultScreen để hiển thị kết quả của lượt học vừa hoàn thành.

### 5.10. Thư mục data

**File decks.js**

Chứa thông tin của 3 bộ từ vựng, bao gồm ID, tên, mô tả, màu nền, hình minh họa và tổng số từ.

**File vocabulary.js**

Chứa danh sách 30 từ vựng được chia thành 3 bộ Magic, Food và Ocean. Mỗi từ có ID, từ tiếng Anh, nghĩa tiếng Việt và nội dung liên quan phục vụ việc học.

### 5.11. File styles/colors.js

File này quản lý các màu sắc dùng chung trong ứng dụng.

Việc tập trung màu sắc vào một file giúp giao diện đồng nhất và dễ thay đổi khi cần thiết.

### 5.12. Thư mục assets

Chứa các hình ảnh minh họa được sử dụng trong ứng dụng, chia thành các thư mục Magic, Food và Ocean. Ngoài ra còn có hình trang trí banner.

## 6. Cách sử dụng ứng dụng

1. Mở ứng dụng và chọn một bộ từ vựng.
2. Nhấn vào thẻ để xem từ tiếng Anh.
3. Nhấn vào thẻ lần nữa để xem nghĩa tiếng Việt.
4. Chọn Đã nhớ hoặc Cần ôn tập để đánh dấu kết quả.
5. Sử dụng nút trước và tiếp theo để di chuyển giữa các thẻ.
6. Sau khi hoàn thành bộ từ, xem kết quả học tập.
7. Chọn Học lại bộ từ này để bắt đầu lại hoặc Về bộ sưu tập để chọn bộ khác.

## 7. Chạy ứng dụng

Ứng dụng được xây dựng và kiểm tra bằng Expo Snack.

**Link Expo Snack:** https://snack.expo.dev/@tiendatkh79/flashcardapp

**Link Git:** https://github.com/datvokh79/React-Native/

## 8. Hình ảnh giao diện

### 8.1. Màn hình bộ sưu tập

![Màn hình bộ sưu tập](./screenshots/01-bo-suu-tap.png)

Màn hình hiển thị ba bộ từ vựng Magic, Food và Ocean. Người dùng có thể chọn bộ từ muốn học và theo dõi tiến độ ghi nhớ.

### 8.2. Màn hình học từ vựng – Mặt trước

![Thẻ học mặt trước](./screenshots/02-the-mat-truoc.png)

Mặt trước của thẻ hiển thị từ vựng tiếng Anh và hình minh họa tương ứng.

### 8.3. Màn hình học từ vựng – Mặt sau

![Thẻ học mặt sau](./screenshots/03-the-mat-sau.png)

Khi nhấn vào thẻ, ứng dụng lật sang mặt sau để hiển thị nghĩa tiếng Việt của từ.

### 8.4. Chức năng đánh dấu từ vựng

![Đánh dấu từ vựng](./screenshots/04-danh-dau-tu-vung.png)

Người dùng có thể đánh dấu từ đã nhớ hoặc cần ôn tập trong quá trình học. Thanh tiến độ giúp theo dõi vị trí hiện tại trong bộ từ.

### 8.5. Màn hình kết quả học tập

![Kết quả học tập](./screenshots/05-ket-qua.png)

Sau khi hoàn thành bộ từ, ứng dụng hiển thị tổng số từ đã học, số từ đã nhớ và số từ cần ôn tập.
