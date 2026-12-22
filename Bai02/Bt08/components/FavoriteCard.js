
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function FavoriteCard({
  item,
  onPress,
  onRemove,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Ảnh địa điểm */}
      <View style={styles.imageContainer}>
        <Image
          source={item.image}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      {/* Thông tin địa điểm */}
      <View style={styles.info}>
        <Text style={styles.category}>
          {item.category}
        </Text>

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.vnName}>
          {item.vietnameseName}
        </Text>

        <Text style={styles.explore}>
          XEM CHI TIẾT →
        </Text>
      </View>

      {/* Xóa khỏi yêu thích */}
      <TouchableOpacity
        style={styles.removeButton}
        onPress={onRemove}
        activeOpacity={0.7}
      >
        <Text style={styles.removeText}>♥</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 10,
    marginBottom: 15,
    elevation: 3,
  },

  imageContainer: {
    width: 100,
    height: 100,
    borderRadius: 13,
    overflow: 'hidden',
    backgroundColor: colors.sand,
  },

  image: {
    width: '100%',
    height: '100%',
  },

  info: {
    flex: 1,
    paddingHorizontal: 13,
    justifyContent: 'center',
  },

  category: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    marginBottom: 5,
  },

  name: {
    color: colors.navy,
    fontWeight: '900',
    fontSize: 15,
  },

  vnName: {
    color: colors.subText,
    fontSize: 12,
    marginTop: 4,
  },

  explore: {
    color: colors.ocean,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.7,
    marginTop: 10,
  },

  removeButton: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: colors.sand,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 3,
  },

  removeText: {
    color: colors.favorite,
    fontSize: 20,
  },
});
