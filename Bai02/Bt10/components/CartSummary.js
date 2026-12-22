
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import colors from '../styles/colors';

export default function CartSummary({
  totalQuantity,
  totalPrice,
  onCheckout,
}) {
  // Định dạng tiền Việt Nam
  const formatPrice = (price) => {
    return price.toLocaleString('vi-VN') + 'đ';
  };

  const isEmpty = totalQuantity === 0;

  return (
    <View style={styles.container}>
      {/* Tổng số lượng */}
      <View style={styles.row}>
        <View style={styles.labelGroup}>
          <Ionicons
            name="basket-outline"
            size={17}
            color={colors.xam}
          />
          <Text style={styles.label}>
            Tổng số lượng
          </Text>
        </View>

        <Text style={styles.value}>
          {totalQuantity} sản phẩm
        </Text>
      </View>

      {/* Tạm tính */}
      <View style={styles.row}>
        <Text style={styles.label}>
          Tạm tính
        </Text>

        <Text style={styles.value}>
          {formatPrice(totalPrice)}
        </Text>
      </View>

      <View style={styles.divider} />

      {/* Tổng thanh toán */}
      <View style={styles.totalRow}>
        <View>
          <Text style={styles.totalLabel}>
            Tổng thanh toán
          </Text>

          <Text style={styles.note}>
            Đã bao gồm các sản phẩm đã chọn
          </Text>
        </View>

        <Text style={styles.totalPrice}>
          {formatPrice(totalPrice)}
        </Text>
      </View>

      {/* Nút đặt hàng */}
      <TouchableOpacity
        style={[
          styles.button,
          isEmpty && styles.disabledButton,
        ]}
        disabled={isEmpty}
        onPress={onCheckout}
        activeOpacity={0.85}
      >
        <Ionicons
          name="bag-check-outline"
          size={19}
          color={colors.trang}
        />

        <Text style={styles.buttonText}>
          Tiến hành đặt hàng
        </Text>

        <Ionicons
          name="arrow-forward"
          size={18}
          color={colors.trang}
        />
      </TouchableOpacity>

      <View style={styles.footer}>
        <Ionicons
          name="shield-checkmark-outline"
          size={14}
          color={colors.xanhDam}
        />

        <Text style={styles.footerText}>
          Cảm ơn bạn đã lựa chọn PAW HOUSE
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.trang,
    padding: 16,
    borderRadius: 16,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  labelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  label: {
    fontSize: 12,
    color: colors.xam,
  },

  value: {
    fontSize: 13,
    color: colors.chu,
    fontWeight: '600',
  },

  divider: {
    height: 1,
    backgroundColor: colors.vien,
    marginTop: 2,
    marginBottom: 15,
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  totalLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.chu,
  },

  note: {
    fontSize: 9,
    color: colors.xam,
    marginTop: 4,
  },

  totalPrice: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.xanhDam,
  },

  button: {
    backgroundColor: colors.xanhDam,
    paddingVertical: 14,
    paddingHorizontal: 13,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  disabledButton: {
    opacity: 0.45,
  },

  buttonText: {
    color: colors.trang,
    fontWeight: 'bold',
    fontSize: 13,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    gap: 5,
  },

  footerText: {
    fontSize: 10,
    color: colors.xam,
  },
});
