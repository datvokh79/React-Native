
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';

import colors from '../styles/colors';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../redux/cartSlice';

export default function CartScreen({ onBack, onCheckout }) {
  const dispatch = useDispatch();

  // Lấy dữ liệu giỏ hàng từ Redux
  const cartItems = useSelector((state) => state.cart.items);

  // Tính tổng số lượng sản phẩm
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Tính tổng giá trị đơn hàng
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      {/* Tiêu đề giỏ hàng */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
          activeOpacity={0.7}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={colors.chu}
          />
        </TouchableOpacity>

        <View style={styles.headerTitle}>
          <Text style={styles.title}>
            Giỏ hàng của bạn
          </Text>

          <Text style={styles.subtitle}>
            PAW HOUSE - Chăm sóc thú cưng
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons
            name="bag-handle-outline"
            size={22}
            color={colors.xanhDam}
          />
        </View>
      </View>

      {cartItems.length === 0 ? (
        // Giao diện khi giỏ hàng trống
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="bag-outline"
              size={55}
              color={colors.xanhLa}
            />
          </View>

          <Text style={styles.emptyTitle}>
            Giỏ hàng đang trống
          </Text>

          <Text style={styles.emptyDescription}>
            Hãy chọn những món đồ đáng yêu cho thú cưng
            của bạn nhé!
          </Text>

          <TouchableOpacity
            style={styles.shopButton}
            onPress={onBack}
            activeOpacity={0.85}
          >
            <Ionicons
              name="storefront-outline"
              size={18}
              color={colors.trang}
            />

            <Text style={styles.shopButtonText}>
              Tiếp tục mua sắm
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {/* Thông tin tổng quan */}
          <View style={styles.overview}>
            <View>
              <Text style={styles.overviewTitle}>
                Sản phẩm đã chọn
              </Text>

              <Text style={styles.overviewSubtitle}>
                Bạn đang có {totalQuantity} sản phẩm trong giỏ
              </Text>
            </View>

            <View style={styles.quantityBadge}>
              <Text style={styles.quantityText}>
                {totalQuantity}
              </Text>
            </View>
          </View>

          {/* Danh sách sản phẩm có thể cuộn */}
          <FlatList
            style={styles.productList}
            data={cartItems}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={true}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <CartItem
                item={item}
                onIncrease={() =>
                  dispatch(increaseQuantity(item.id))
                }
                onDecrease={() =>
                  dispatch(decreaseQuantity(item.id))
                }
                onRemove={() =>
                  dispatch(removeFromCart(item.id))
                }
              />
            )}
          />

          {/* Khu vực thanh toán cố định phía dưới */}
          <View style={styles.summary}>
            <CartSummary
              totalQuantity={totalQuantity}
              totalPrice={totalPrice}
              onCheckout={onCheckout}
            />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.nen,
    paddingTop: 28,
  },

  header: {
    height: 55,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  backButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.trang,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    flex: 1,
    alignItems: 'center',
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.chu,
  },

  subtitle: {
    fontSize: 10,
    color: colors.xam,
    marginTop: 3,
  },

  headerIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.trang,
    justifyContent: 'center',
    alignItems: 'center',
  },

  overview: {
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 4,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 13,
    backgroundColor: colors.trang,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  overviewTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.chu,
  },

  overviewSubtitle: {
    fontSize: 10,
    color: colors.xam,
    marginTop: 3,
  },

  quantityBadge: {
    backgroundColor: colors.xanhDam,
    minWidth: 30,
    height: 30,
    borderRadius: 15,
    paddingHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  quantityText: {
    color: colors.trang,
    fontSize: 12,
    fontWeight: 'bold',
  },

  // Phần quan trọng: chiếm toàn bộ khoảng trống còn lại
  productList: {
    flex: 1,
    minHeight: 0,
  },

  list: {
    paddingHorizontal: 15,
    paddingTop: 7,
    paddingBottom: 15,
  },

  summary: {
    backgroundColor: colors.trang,
    paddingHorizontal: 15,
    paddingTop: 8,
    paddingBottom: 8,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },

  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 35,
  },

  emptyIcon: {
    width: 105,
    height: 105,
    borderRadius: 30,
    backgroundColor: colors.nenPhu,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.chu,
    marginTop: 18,
  },

  emptyDescription: {
    fontSize: 13,
    color: colors.xam,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 8,
  },

  shopButton: {
    backgroundColor: colors.xanhDam,
    paddingHorizontal: 24,
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  shopButtonText: {
    color: colors.trang,
    fontWeight: 'bold',
    fontSize: 13,
  },
});
