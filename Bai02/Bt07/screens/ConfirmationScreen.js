import React from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import BookingSummary from '../components/BookingSummary';
import colors from '../styles/colors';

export default function ConfirmationScreen({ route, navigation }) {
  const { booking } = route.params;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.successIcon}>
        <Text style={styles.check}>✓</Text>
      </View>

      <Text style={styles.successTitle}>
        Đặt lịch thành công!
      </Text>

      <Text style={styles.description}>
        Cảm ơn bạn đã lựa chọn NhaTrang Studio.
        Thông tin lịch hẹn của bạn đã được ghi nhận.
      </Text>

      <View style={styles.codeBox}>
        <Text style={styles.codeLabel}>MÃ ĐẶT LỊCH</Text>

        <Text style={styles.code}>
          {booking.maDatLich}
        </Text>
      </View>

      <BookingSummary booking={booking} />

      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>LƯU Ý</Text>
        <Text style={styles.noticeText}>
          Đây là lịch đặt giả lập phục vụ bài thực hành.
          Ứng dụng chưa gửi thông tin đến hệ thống đặt lịch thực tế.
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.buttonText}>
          VỀ TRANG CHỦ
        </Text>
      </Pressable>

      <Pressable
        style={styles.editButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.editText}>
          ← Quay lại chỉnh sửa lịch hẹn
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: 22,
    paddingBottom: 40,
    alignItems: 'center',
  },

  successIcon: {
    width: 76,
    height: 76,
    borderRadius: 40,
    backgroundColor: colors.beachLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    borderWidth: 2,
    borderColor: colors.turquoise,
  },

  check: {
    fontSize: 38,
    color: colors.success,
    fontWeight: '900',
  },

  successTitle: {
    color: colors.deepSea,
    fontSize: 24,
    fontWeight: '900',
    marginTop: 20,
  },

  description: {
    color: colors.textLight,
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 22,
    marginTop: 10,
  },

  codeBox: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 18,
    width: '100%',
    alignItems: 'center',
    marginTop: 25,
    borderWidth: 1,
    borderColor: colors.border,
  },

  codeLabel: {
    color: colors.textLight,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },

  code: {
    color: colors.ocean,
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 2,
    marginTop: 8,
  },

  notice: {
    width: '100%',
    backgroundColor: colors.sand,
    padding: 15,
    borderRadius: 13,
    marginTop: 18,
  },

  noticeTitle: {
    color: colors.deepSea,
    fontWeight: '900',
    fontSize: 11,
  },

  noticeText: {
    color: colors.text,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },

  button: {
    backgroundColor: colors.ocean,
    paddingVertical: 17,
    borderRadius: 14,
    width: '100%',
    alignItems: 'center',
    marginTop: 25,
  },

  buttonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
  },

  editButton: {
    padding: 17,
  },

  editText: {
    color: colors.ocean,
    fontSize: 13,
    fontWeight: '700',
  },
});