import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function ServiceCard({ item, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <Image
        source={item.anh}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.category}>{item.nhom}</Text>
          <Text style={styles.duration}>{item.thoiLuong}</Text>
        </View>

        <Text style={styles.name}>{item.ten}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>
            {item.gia.toLocaleString('vi-VN')}đ
          </Text>

          <Text style={styles.detail}>Chi tiết →</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 17,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  pressed: {
    opacity: 0.8,
  },

  image: {
    width: '100%',
    height: 145,
    backgroundColor: colors.sand,
  },

  content: {
    padding: 11,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  category: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },

  duration: {
    color: colors.textLight,
    fontSize: 10,
  },

  name: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
    marginTop: 9,
    minHeight: 38,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  price: {
    color: colors.deepSea,
    fontSize: 13,
    fontWeight: '800',
  },

  detail: {
    color: colors.ocean,
    fontSize: 11,
    fontWeight: '700',
  },
});