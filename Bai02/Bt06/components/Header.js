import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function Header() {
  const today = new Date();

  const ngayThang = today.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.brand}>CAMPUS 24</Text>
          <Text style={styles.subtitle}>
            YOUR STUDENT SCHEDULE
          </Text>
        </View>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>Đ</Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <View>
          <Text style={styles.greeting}>
            Xin chào, Tiến Đạt!
          </Text>

          <Text style={styles.description}>
            Sẵn sàng cho một ngày học tập hiệu quả?
          </Text>
        </View>

        <View style={styles.dateBox}>
          <Text style={styles.dateLabel}>HÔM NAY</Text>
          <Text style={styles.dateText}>{ngayThang}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.header,
    paddingHorizontal: 24,
    paddingTop: 25,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  brand: {
    color: colors.textLight,
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  subtitle: {
    color: '#AFC3E2',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 5,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: colors.header,
    fontSize: 21,
    fontWeight: '900',
  },

  bottomRow: {
    marginTop: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },

  greeting: {
    color: colors.textLight,
    fontSize: 21,
    fontWeight: '800',
  },

  description: {
    color: '#AFC3E2',
    fontSize: 11,
    marginTop: 7,
  },

  dateBox: {
    alignItems: 'flex-end',
  },

  dateLabel: {
    color: '#AFC3E2',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },

  dateText: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 5,
  },
});