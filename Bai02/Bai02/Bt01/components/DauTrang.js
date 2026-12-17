
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MAU, KHOANG_CACH } from '../styles/mauSac';

export default function DauTrang() {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.logo}>NHA TRANG ƠI!</Text>
          <Text style={styles.slogan}>Thành phố biển gọi tên bạn</Text>
        </View>

        <Pressable style={styles.searchButton}>
          <Text style={styles.searchIcon}>⌕</Text>
        </Pressable>
      </View>

      <View style={styles.greeting}>
        <Text style={styles.greetingSmall}>XIN CHÀO, BẠN!</Text>
        <Text style={styles.title}>
          Hôm nay mình{'\n'}đi đâu nhỉ?
        </Text>
        <Text style={styles.description}>
          Cùng khám phá những góc đẹp của Nha Trang nhé.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 12,
    paddingHorizontal: KHOANG_CACH.lon,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: MAU.bien,
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  slogan: {
    color: MAU.chuPhu,
    fontSize: 12,
    marginTop: 3,
  },
  searchButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: MAU.bienNhat,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIcon: {
    fontSize: 29,
    color: MAU.bien,
  },
  greeting: {
    marginTop: 30,
  },
  greetingSmall: {
    color: MAU.do,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  title: {
    color: MAU.chu,
    fontSize: 31,
    fontWeight: '900',
    lineHeight: 39,
    marginTop: 8,
  },
  description: {
    color: MAU.chuPhu,
    fontSize: 14,
    marginTop: 8,
    lineHeight: 21,
  },
});
