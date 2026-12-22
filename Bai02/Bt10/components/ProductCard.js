
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function ProductCard({ product, onPress }) {
  // Định dạng giá tiền Việt Nam
  const formatPrice = (price) => {
    return price.toLocaleString('vi-VN') + 'đ';
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      {/* Hình ảnh sản phẩm */}
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Thông tin sản phẩm */}
      <View style={styles.info}>
        <Text style={styles.category}>
          {product.category}
        </Text>

        <Text
          style={styles.name}
          numberOfLines={2}
        >
          {product.name}
        </Text>

        <View style={styles.bottom}>
          <Text style={styles.price}>
            {formatPrice(product.price)}
          </Text>

          <Text style={styles.rating}>
            ★ {product.rating}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.trang,
    borderRadius: 14,
    overflow: 'hidden',
    margin: 6,
    elevation: 2,
  },

  image: {
    width: '100%',
    height: 145,
    backgroundColor: colors.nenPhu,
  },

  info: {
    padding: 11,
  },

  category: {
    color: colors.xam,
    fontSize: 10,
    marginBottom: 5,
  },

  name: {
    color: colors.chu,
    fontSize: 13,
    fontWeight: 'bold',
    minHeight: 36,
  },

  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 9,
  },

  price: {
    color: colors.xanhDam,
    fontWeight: 'bold',
    fontSize: 13,
  },

  rating: {
    color: '#C18B42',
    fontSize: 11,
  },
});
