
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';

import products from '../data/products';
import colors from '../styles/colors';
import ProductCard from '../components/ProductCard';
import CartBadge from '../components/CartBadge';
import { addToCart } from '../redux/cartSlice';

const categories = [
  'Tất cả',
  'Thức ăn',
  'Đồ chơi',
  'Phụ kiện',
  'Chăm sóc',
];

export default function HomeScreen({ onProductPress, onCartPress }) {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const dispatch = useDispatch();

  // Lấy danh sách sản phẩm trong giỏ hàng từ Redux
  const cartItems = useSelector((state) => state.cart.items);

  // Tính tổng số lượng sản phẩm trong giỏ hàng
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Lọc sản phẩm theo danh mục
  const filteredProducts =
    selectedCategory === 'Tất cả'
      ? products
      : products.filter(
          (item) => item.category === selectedCategory
        );

  // Thêm sản phẩm vào giỏ hàng
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <View style={styles.container}>
      {/* Phần đầu trang */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>PAW HOUSE</Text>
          <Text style={styles.slogan}>
            Người bạn của thú cưng
          </Text>
        </View>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={onCartPress}
          activeOpacity={0.8}
        >
          <Ionicons
            name="bag-handle-outline"
            size={25}
            color={colors.xanhDam}
          />

          <View style={styles.headerBadge}>
            <CartBadge count={totalQuantity} />
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* Banner giới thiệu */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerSmall}>
              CHĂM SÓC MỖI NGÀY
            </Text>

            <Text style={styles.bannerTitle}>
              Yêu thương{'\n'}từ những điều nhỏ
            </Text>

            <Text style={styles.bannerDescription}>
              Sản phẩm dành cho những người bạn bốn chân.
            </Text>
          </View>

          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500',
            }}
            style={styles.bannerImage}
            resizeMode="cover"
          />
        </View>

        {/* Danh mục sản phẩm */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Danh mục sản phẩm
          </Text>

          <Text style={styles.sectionSubtitle}>
            Tìm món đồ phù hợp cho thú cưng
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category &&
                  styles.categoryActive,
              ]}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category &&
                    styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Danh sách sản phẩm */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Sản phẩm nổi bật
          </Text>

          <Text style={styles.sectionSubtitle}>
            {filteredProducts.length} sản phẩm đang được giới thiệu
          </Text>
        </View>

        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={styles.productRow}
          contentContainerStyle={styles.productList}
          renderItem={({ item }) => (
            <View style={styles.productWrapper}>
              <ProductCard
                product={item}
                onPress={() => onProductPress(item)}
              />

              <TouchableOpacity
                style={styles.addButton}
                onPress={() => handleAddToCart(item)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="add"
                  size={17}
                  color={colors.trang}
                />

                <Text style={styles.addButtonText}>
                  Thêm vào giỏ
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />

        <View style={styles.bottomSpace} />
      </ScrollView>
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
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  brand: {
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 2,
    color: colors.xanhDam,
  },

  slogan: {
    fontSize: 11,
    color: colors.xam,
    marginTop: 3,
  },

  cartButton: {
    backgroundColor: colors.trang,
    width: 43,
    height: 43,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerBadge: {
    position: 'absolute',
    top: -7,
    right: -7,
    zIndex: 2,
  },

  banner: {
    backgroundColor: colors.xanhDam,
    marginHorizontal: 16,
    marginTop: 10,
    borderRadius: 19,
    padding: 17,
    minHeight: 175,
    flexDirection: 'row',
    overflow: 'hidden',
    alignItems: 'center',
  },

  bannerContent: {
    flex: 1,
    zIndex: 1,
  },

  bannerSmall: {
    color: colors.camDat,
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  bannerTitle: {
    color: colors.trang,
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
    lineHeight: 27,
  },

  bannerDescription: {
    color: '#E6EBDD',
    fontSize: 10,
    marginTop: 8,
    lineHeight: 16,
  },

  bannerImage: {
    width: 112,
    height: 135,
    borderRadius: 14,
    marginLeft: 5,
  },

  sectionHeader: {
    paddingHorizontal: 20,
    marginTop: 23,
    marginBottom: 11,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.chu,
  },

  sectionSubtitle: {
    fontSize: 11,
    color: colors.xam,
    marginTop: 4,
  },

  categoryList: {
    paddingHorizontal: 15,
  },

  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: colors.trang,
    marginHorizontal: 5,
  },

  categoryActive: {
    backgroundColor: colors.xanhDam,
  },

  categoryText: {
    fontSize: 11,
    color: colors.chu,
  },

  categoryTextActive: {
    color: colors.trang,
    fontWeight: 'bold',
  },

  productList: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },

  productRow: {
    justifyContent: 'space-between',
  },

  productWrapper: {
    flex: 1,
  },

  addButton: {
    backgroundColor: colors.xanhDam,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 9,
    marginHorizontal: 6,
    marginTop: -2,
    marginBottom: 12,
    borderRadius: 9,
  },

  addButtonText: {
    color: colors.trang,
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 4,
  },

  bottomSpace: {
    height: 15,
  },
});
