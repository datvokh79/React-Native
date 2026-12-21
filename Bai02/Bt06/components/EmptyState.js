import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Text style={styles.icon}>☀</Text>
      </View>

      <Text style={styles.title}>HÔM NAY THẬT THẢNH THƠI!</Text>

      <Text style={styles.description}>
        Bạn chưa có lịch học trong ngày này.
        {'\n'}
        Hãy tận hưởng khoảng thời gian dành cho bản thân nhé!
      </Text>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          NO CLASSES TODAY
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    marginTop: 12,
    paddingHorizontal: 22,
    paddingVertical: 30,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },

  iconCircle: {
    width: 65,
    height: 65,
    borderRadius: 22,
    backgroundColor: '#FFF5DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  icon: {
    fontSize: 34,
    color: '#F0A928',
  },

  title: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 0.5,
  },

  description: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
  },

  badge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 18,
  },

  badgeText: {
    color: colors.primary,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
});