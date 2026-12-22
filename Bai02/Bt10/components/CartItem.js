
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import colors from '../styles/colors';

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  const formatPrice = (price) => {
    return price.toLocaleString('vi-VN') + 'đ';
  };

  // Kiểm tra số lượng tồn kho
  const stock = item.stock ?? Infinity;
  const isMaxQuantity = item.quantity >= stock;

  return (
    <View style={styles.container}>
      {/* Ảnh sản phẩm */}
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Thông tin sản phẩm */}
      <View style={styles.info}>
        <Text
          style={styles.name}
          numberOfLines={2}
        >
          {item.name}
        </Text>

        <Text style={styles.price}>
          {formatPrice(item.price)}
        </Text>

        {/* Điều chỉnh số lượng */}
        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={onDecrease}
            disabled={item.quantity <= 1}
            activeOpacity={0.7}
          >
            <Ionicons
              name="remove"
              size={16}
              color={
                item.quantity <= 1
                  ? colors.xam
                  : colors.chu
              }
            />
          </TouchableOpacity>

          <Text style={styles.quantity}>
            {item.quantity}
          </Text>

          <TouchableOpacity
            style={[
              styles.quantityButton,
              isMaxQuantity && styles.disabledButton,
            ]}
            onPress={onIncrease}
            disabled={isMaxQuantity}
            activeOpacity={0.7}
          >
            <Ionicons
              name="add"
              size={16}
              color={
                isMaxQuantity
                  ? colors.xam
                  : colors.chu
              }
            />
          </TouchableOpacity>
        </View>

        {isMaxQuantity && (
          <Text style={styles.stockNote}>
            Đã đạt số lượng tồn kho
          </Text>
        )}
      </View>

      {/* Thành tiền và xóa sản phẩm */}
      <View style={styles.right}>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={onRemove}
          activeOpacity={0.7}
        >
          <Ionicons
            name="trash-outline"
            size={18}
            color={colors.do}
          />
        </TouchableOpacity>

        <View style={styles.subtotalBox}>
          <Text style={styles.subtotalLabel}>
            Thành tiền
          </Text>

          <Text style={styles.subtotal}>
            {formatPrice(item.price * item.quantity)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.trang,
    borderRadius: 14,
    padding: 11,
    marginBottom: 10,
    alignItems: 'center',
  },

  image: {
    width: 82,
    height: 82,
    borderRadius: 10,
    backgroundColor: colors.nenPhu,
  },

  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },

  name: {
    fontWeight: 'bold',
    fontSize: 13,
    color: colors.chu,
    lineHeight: 18,
  },

  price: {
    color: colors.xanhDam,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
  },

  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
  },

  quantityButton: {
    width: 27,
    height: 27,
    backgroundColor: colors.nen,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.45,
  },

  quantity: {
    marginHorizontal: 13,
    fontWeight: 'bold',
    fontSize: 13,
    color: colors.chu,
  },

  stockNote: {
    fontSize: 9,
    color: colors.do,
    marginTop: 4,
  },

  right: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 75,
    marginLeft: 5,
  },

  removeButton: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: '#FCEFEB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  subtotalBox: {
    alignItems: 'flex-end',
  },

  subtotalLabel: {
    fontSize: 9,
    color: colors.xam,
    marginBottom: 3,
  },

  subtotal: {
    fontWeight: 'bold',
    fontSize: 11,
    color: colors.chu,
  },
});
