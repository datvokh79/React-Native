
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function ProductDetail({ product }) {
  if (!product) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.info}>
        <Text style={styles.category}>
          {product.category}
        </Text>

        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          {product.price.toLocaleString('vi-VN')}đ
        </Text>

        <Text style={styles.rating}>
          ★ {product.rating}/5
        </Text>

        <Text style={styles.descriptionTitle}>
          Mô tả sản phẩm
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <Text style={styles.stock}>
          Số lượng còn lại: {product.stock}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.trang,
    borderRadius: 18,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 280,
    backgroundColor: colors.nenPhu,
  },
  info: {
    padding: 18,
  },
  category: {
    color: colors.xam,
    fontSize: 12,
  },
  name: {
    fontSize: 21,
    fontWeight: 'bold',
    color: colors.chu,
    marginTop: 7,
  },
  price: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.xanhDam,
    marginTop: 12,
  },
  rating: {
    color: '#C18B42',
    marginTop: 7,
  },
  descriptionTitle: {
    fontWeight: 'bold',
    color: colors.chu,
    marginTop: 20,
    marginBottom: 7,
  },
  description: {
    fontSize: 14,
    color: colors.xam,
    lineHeight: 22,
  },
  stock: {
    color: colors.xanhDam,
    fontSize: 12,
    marginTop: 15,
  },
});
