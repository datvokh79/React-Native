
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useDispatch } from 'react-redux';

import ProductDetail from '../components/ProductDetail';
import colors from '../styles/colors';
import { addToCart } from '../redux/cartSlice';

export default function DetailScreen({
  product,
  onBack,
  onGoCart,
}) {
  const dispatch = useDispatch();

  if (!product) {
    return null;
  }

  const handleAdd = () => {
    dispatch(addToCart(product));

    Alert.alert(
      'Đã thêm sản phẩm',
      `${product.name} đã được thêm vào giỏ hàng.`,
      [
        { text: 'Tiếp tục mua sắm', style: 'cancel' },
        { text: 'Xem giỏ hàng', onPress: onGoCart },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={23} color={colors.chu} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Chi tiết sản phẩm</Text>

        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <ProductDetail product={product} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.cartButton}
          onPress={onGoCart}
        >
          <Ionicons
            name="bag-handle-outline"
            size={22}
            color={colors.xanhDam}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAdd}
        >
          <Ionicons name="add" size={20} color={colors.trang} />
          <Text style={styles.addButtonText}>Thêm vào giỏ hàng</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.nen,
    paddingTop: 42,
  },
  header: {
    height: 55,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.trang,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.chu,
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  footer: {
    flexDirection: 'row',
    backgroundColor: colors.trang,
    padding: 15,
    gap: 12,
  },
  cartButton: {
    width: 50,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.nen,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.xanhDam,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: colors.trang,
    fontWeight: 'bold',
    marginLeft: 7,
  },
});
