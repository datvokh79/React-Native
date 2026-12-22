import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import colors from '../styles/colors';

export default function BookingSummary({ booking }) {
  if (!booking || !booking.dichVu) {
    return null;
  }

  const { dichVu, ngay, gio, tenKhachHang } = booking;

  const ngayHienThi = ngay
    ? ngay.split('-').reverse().join('/')
    : 'Chưa chọn';

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>THÔNG TIN ĐẶT LỊCH</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Dịch vụ</Text>
        <Text style={styles.value}>{dichVu.ten}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Ngày chụp</Text>
        <Text style={styles.value}>{ngayHienThi}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Giờ chụp</Text>
        <Text style={styles.value}>{gio || 'Chưa chọn'}</Text>
      </View>

      {tenKhachHang ? (
        <View style={styles.row}>
          <Text style={styles.label}>Khách hàng</Text>
          <Text style={styles.value}>{tenKhachHang}</Text>
        </View>
      ) : null}

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.totalLabel}>Tổng chi phí</Text>
        <Text style={styles.totalPrice}>
          {dichVu.gia.toLocaleString('vi-VN')}đ
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 17,
    marginTop: 15,
    borderWidth: 1,
    borderColor: colors.border,
  },

  heading: {
    color: colors.ocean,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 15,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  label: {
    color: colors.textLight,
    fontSize: 13,
  },

  value: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
    maxWidth: '60%',
    textAlign: 'right',
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 5,
  },

  totalLabel: {
    color: colors.text,
    fontWeight: '800',
    fontSize: 14,
  },

  totalPrice: {
    color: colors.ocean,
    fontSize: 17,
    fontWeight: '900',
  },
});