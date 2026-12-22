
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function DestinationCard({
  item,
  onPress,
  isFavorite,
  onFavoritePress,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.92}
    >
      {/* Hình ảnh phân khu */}
      <View style={styles.imageContainer}>
        <Image
          source={item.image}
          style={styles.image}
          resizeMode="cover"
        />

        {/* Lớp phủ nhẹ trên ảnh */}
        <View style={styles.imageOverlay} />

        {/* Nút yêu thích */}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={onFavoritePress}
          activeOpacity={0.8}
        >
          <Text style={styles.heart}>
            {isFavorite ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>

        {/* Nhãn danh mục */}
        <View style={styles.category}>
          <Text style={styles.categoryText}>
            {item.category}
          </Text>
        </View>

        {/* Số thứ tự */}
        <View style={styles.number}>
          <Text style={styles.numberText}>
            0{item.id}
          </Text>
        </View>
      </View>

      {/* Thông tin địa điểm */}
      <View style={styles.info}>
        <View style={styles.titleContainer}>
          <View style={styles.titleGroup}>
            <Text style={styles.name}>
              {item.name}
            </Text>

            <Text style={styles.vnName}>
              {item.vietnameseName}
            </Text>
          </View>

          <Text style={styles.arrow}>↗</Text>
        </View>

        <View style={styles.bottomInfo}>
          <Text style={styles.explore}>
            KHÁM PHÁ ĐỊA ĐIỂM
          </Text>

          <View style={styles.line} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 3,
  },

  imageContainer: {
    height: 190,
    position: 'relative',
    backgroundColor: colors.sand,
  },

  image: {
    width: '100%',
    height: '100%',
  },

  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10, 43, 58, 0.08)',
  },

  favoriteButton: {
    position: 'absolute',
    top: 13,
    right: 13,
    width: 40,
    height: 40,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  heart: {
    color: colors.favorite,
    fontSize: 24,
    fontWeight: '700',
  },

  category: {
    position: 'absolute',
    bottom: 13,
    left: 13,
    backgroundColor: colors.white,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
  },

  categoryText: {
    color: colors.ocean,
    fontSize: 11,
    fontWeight: '800',
  },

  number: {
    position: 'absolute',
    bottom: 13,
    right: 14,
  },

  numberText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },

  info: {
    paddingHorizontal: 17,
    paddingTop: 15,
    paddingBottom: 16,
  },

  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  titleGroup: {
    flex: 1,
  },

  name: {
    fontSize: 18,
    color: colors.navy,
    fontWeight: '900',
  },

  vnName: {
    fontSize: 13,
    color: colors.subText,
    marginTop: 5,
  },

  arrow: {
    fontSize: 23,
    color: colors.ocean,
    fontWeight: '700',
    marginLeft: 10,
  },

  bottomInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },

  explore: {
    fontSize: 9,
    color: colors.ocean,
    fontWeight: '900',
    letterSpacing: 1.2,
  },

  line: {
    height: 1,
    backgroundColor: colors.aqua,
    flex: 1,
    marginLeft: 12,
  },
});
