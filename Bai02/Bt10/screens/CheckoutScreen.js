
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';

import colors from '../styles/colors';
import { clearCart } from '../redux/cartSlice';

export default function CheckoutScreen({ onHome }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [orderSuccess, setOrderSuccess] = useState(false);

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const formatPrice = (price) => {
    return price.toLocaleString('vi-VN') + 'đ';
  };

  // Xác nhận đặt hàng
  const handleConfirm = () => {
    if (cartItems.length === 0) {
      return;
    }

    dispatch(clearCart());
    setOrderSuccess(true);
  };

  // Giao diện sau khi đặt hàng thành công
  if (orderSuccess) {
    return (
      <View style={styles.container}>
        <View style={styles.successCard}>
          <View style={styles.successIcon}>
            <Ionicons
              name="checkmark"
              size={48}
              color={colors.trang}
            />
          </View>

          <Text style={styles.successTitle}>
            Đặt hàng thành công!
          </Text>

          <Text style={styles.successDescription}>
            Cảm ơn bạn đã mua sắm tại PAW HOUSE.
            Đơn hàng mô phỏng của bạn đã được ghi nhận.
          </Text>

          <View style={styles.successInfo}>
            <Ionicons
              name="checkmark-circle"
              size={19}
              color={colors.xanhDam}
            />

            <Text style={styles.successInfoText}>
              Giỏ hàng đã được cập nhật.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.confirmButton}
            onPress={onHome}
            activeOpacity={0.8}
          >
            <Ionicons
              name="home-outline"
              size={19}
              color={colors.trang}
            />

            <Text style={styles.confirmText}>
              Về trang chủ
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>PAW HOUSE</Text>
        <Text style={styles.subtitle}>Xác nhận đơn hàng</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Ionicons
              name="paw"
              size={43}
              color={colors.xanhDam}
            />
          </View>

          <Text style={styles.title}>
            Cảm ơn bạn đã lựa chọn PAW HOUSE!
          </Text>

          <Text style={styles.description}>
            Kiểm tra thông tin đơn hàng trước khi xác nhận đặt hàng.
            Đây là chức năng mô phỏng phục vụ bài tập.
          </Text>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.label}>Số lượng sản phẩm</Text>
            <Text style={styles.value}>
              {totalQuantity} sản phẩm
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Tạm tính</Text>
            <Text style={styles.value}>
              {formatPrice(totalPrice)}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.totalLabel}>
              Tổng thanh toán
            </Text>

            <Text style={styles.totalPrice}>
              {formatPrice(totalPrice)}
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.confirmButton,
              cartItems.length === 0 && styles.disabledButton,
            ]}
            onPress={handleConfirm}
            disabled={cartItems.length === 0}
            activeOpacity={0.8}
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={20}
              color={colors.trang}
            />

            <Text style={styles.confirmText}>
              Xác nhận đặt hàng
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={onHome}
          >
            <Text style={styles.backText}>
              Quay về trang chủ
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.note}>
          Đơn hàng được xử lý mô phỏng, chưa tích hợp thanh toán trực tuyến.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.nen,
    justifyContent: 'center',
    padding: 20,
  },

  header: {
    alignItems: 'center',
    marginBottom: 22,
  },

  brand: {
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 3,
    color: colors.xanhDam,
  },

  subtitle: {
    fontSize: 13,
    color: colors.xam,
    marginTop: 7,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  card: {
    backgroundColor: colors.trang,
    padding: 22,
    borderRadius: 20,
    alignItems: 'center',
  },

  iconCircle: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: colors.nen,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.chu,
    textAlign: 'center',
    marginTop: 18,
  },

  description: {
    fontSize: 12,
    color: colors.xam,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 9,
  },

  divider: {
    width: '100%',
    height: 1,
    backgroundColor: colors.vien,
    marginVertical: 20,
  },

  row: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  label: {
    color: colors.xam,
    fontSize: 13,
  },

  value: {
    color: colors.chu,
    fontWeight: 'bold',
  },

  totalLabel: {
    color: colors.chu,
    fontWeight: 'bold',
    fontSize: 14,
  },

  totalPrice: {
    color: colors.xanhDam,
    fontSize: 16,
    fontWeight: 'bold',
  },

  confirmButton: {
    width: '100%',
    backgroundColor: colors.xanhDam,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 9,
    marginTop: 8,
  },

  disabledButton: {
    opacity: 0.45,
  },

  confirmText: {
    color: colors.trang,
    fontWeight: 'bold',
  },

  backButton: {
    padding: 13,
    marginTop: 5,
  },

  backText: {
    color: colors.xanhDam,
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
  },

  note: {
    color: colors.xam,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 15,
    lineHeight: 16,
  },

  successCard: {
    backgroundColor: colors.trang,
    padding: 25,
    borderRadius: 22,
    alignItems: 'center',
  },

  successIcon: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: colors.xanhDam,
    alignItems: 'center',
    justifyContent: 'center',
  },

  successTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: colors.xanhDam,
    marginTop: 20,
    textAlign: 'center',
  },

  successDescription: {
    fontSize: 13,
    color: colors.xam,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
  },

  successInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.nen,
    padding: 13,
    borderRadius: 10,
    marginTop: 22,
    width: '100%',
  },

  successInfoText: {
    color: colors.xanhDam,
    fontSize: 12,
    fontWeight: '600',
  },
});
