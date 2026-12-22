
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Provider, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

import store from './redux/store';
import colors from './styles/colors';

import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import CartBadge from './components/CartBadge';

// Thành phần điều khiển chính của ứng dụng
function MainApp() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Lấy danh sách sản phẩm trong giỏ hàng từ Redux
  const cartItems = useSelector((state) => state.cart.items);

  // Tính tổng số lượng để hiển thị trên biểu tượng giỏ hàng
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Mở trang chi tiết sản phẩm
  const openDetail = (product) => {
    setSelectedProduct(product);
    setCurrentScreen('detail');
  };

  // Chuyển về trang chủ
  const goHome = () => {
    setCurrentScreen('home');
    setSelectedProduct(null);
  };

  // Hiển thị màn hình tương ứng
  const renderScreen = () => {
    switch (currentScreen) {
      case 'detail':
        return (
          <DetailScreen
            product={selectedProduct}
            onBack={goHome}
            onGoCart={() => setCurrentScreen('cart')}
          />
        );

      case 'cart':
        return (
          <CartScreen
            onBack={goHome}
            onCheckout={() => setCurrentScreen('checkout')}
          />
        );

      case 'checkout':
        return (
          <CheckoutScreen
            onHome={goHome}
          />
        );

      default:
        return (
          <HomeScreen
            onProductPress={openDetail}
            onCartPress={() => setCurrentScreen('cart')}
          />
        );
    }
  };

  // Ẩn thanh điều hướng ở trang chi tiết và thanh toán
  const showBottomNav =
    currentScreen !== 'detail' &&
    currentScreen !== 'checkout';

  return (
    <View style={styles.container}>
      {/* Nội dung màn hình */}
      <View style={styles.content}>
        {renderScreen()}
      </View>

      {/* Thanh điều hướng phía dưới */}
      {showBottomNav && (
        <View style={styles.bottomNav}>
          {/* Nút trang chủ */}
          <TouchableOpacity
            style={styles.navItem}
            onPress={goHome}
            activeOpacity={0.7}
          >
            <Ionicons
              name="home"
              size={22}
              color={
                currentScreen === 'home'
                  ? colors.xanhDam
                  : colors.xam
              }
            />

            <Text
              style={[
                styles.navText,
                currentScreen === 'home' && styles.activeText,
              ]}
            >
              Trang chủ
            </Text>
          </TouchableOpacity>

          {/* Nút giỏ hàng */}
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setCurrentScreen('cart')}
            activeOpacity={0.7}
          >
            <View style={styles.cartIcon}>
              <Ionicons
                name="bag-handle-outline"
                size={22}
                color={
                  currentScreen === 'cart'
                    ? colors.xanhDam
                    : colors.xam
                }
              />

              <CartBadge count={totalQuantity} />
            </View>

            <Text
              style={[
                styles.navText,
                currentScreen === 'cart' && styles.activeText,
              ]}
            >
              Giỏ hàng
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

// Bọc ứng dụng bằng Redux Provider
export default function App() {
  return (
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.nen,
  },

  content: {
    flex: 1,
  },

  bottomNav: {
    height: 68,
    backgroundColor: colors.trang,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.vien,
    paddingBottom: 5,
  },

  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 90,
  },

  cartIcon: {
    position: 'relative',
  },

  navText: {
    fontSize: 11,
    color: colors.xam,
    marginTop: 3,
  },

  activeText: {
    color: colors.xanhDam,
    fontWeight: 'bold',
  },
});
