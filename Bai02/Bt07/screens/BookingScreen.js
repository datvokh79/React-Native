import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Alert,
  StyleSheet,
} from 'react-native';

import DateSelector from '../components/DateSelector';
import TimeSlot from '../components/TimeSlot';
import BookingSummary from '../components/BookingSummary';

import colors from '../styles/colors';

const gioChup = [
  '08:00',
  '09:30',
  '11:00',
  '13:00',
  '14:30',
  '16:00',
];

export default function BookingScreen({ route, navigation }) {
  const { dichVu } = route.params;

  const [ngay, setNgay] = useState(() => {
    const date = new Date();

    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-');
  });

  const [gio, setGio] = useState('');
  const [tenKhachHang, setTenKhachHang] = useState('');

  const xacNhanDatLich = () => {
    if (!tenKhachHang.trim()) {
      Alert.alert(
        'Thiếu thông tin',
        'Vui lòng nhập tên khách hàng trước khi tiếp tục.'
      );
      return;
    }

    if (!gio) {
      Alert.alert(
        'Chưa chọn giờ',
        'Vui lòng chọn khung giờ chụp ảnh.'
      );
      return;
    }

    const booking = {
      dichVu,
      ngay,
      gio,
      tenKhachHang: tenKhachHang.trim(),
      maDatLich: 'NT' + Date.now().toString().slice(-8),
    };

    navigation.navigate('Confirmation', {
      booking,
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.eyebrow}>YOUR APPOINTMENT</Text>

      <Text style={styles.title}>Đặt lịch chụp</Text>

      <Text style={styles.subtitle}>
        Chọn thời gian phù hợp cho buổi chụp của bạn.
      </Text>

      <View style={styles.serviceBox}>
        <Text style={styles.serviceLabel}>DỊCH VỤ ĐÃ CHỌN</Text>
        <Text style={styles.serviceName}>{dichVu.ten}</Text>
        <Text style={styles.servicePrice}>
          {dichVu.gia.toLocaleString('vi-VN')}đ · {dichVu.thoiLuong}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>01. Chọn ngày chụp</Text>

      <DateSelector
        ngayChon={ngay}
        onChonNgay={setNgay}
      />

      <Text style={styles.sectionTitle}>02. Chọn khung giờ</Text>

      <View style={styles.timeList}>
        {gioChup.map((item) => (
          <TimeSlot
            key={item}
            time={item}
            selected={gio === item}
            onPress={() => setGio(item)}
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>03. Thông tin khách hàng</Text>

      <Text style={styles.inputLabel}>Họ và tên</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tên khách hàng..."
        placeholderTextColor={colors.textLight}
        value={tenKhachHang}
        onChangeText={setTenKhachHang}
        maxLength={50}
      />

      <BookingSummary
        booking={{
          dichVu,
          ngay,
          gio,
          tenKhachHang,
        }}
      />

      <Pressable
        style={styles.button}
        onPress={xacNhanDatLich}
      >
        <Text style={styles.buttonText}>
          XÁC NHẬN ĐẶT LỊCH →
        </Text>
      </Pressable>

      <Pressable
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>← Quay lại dịch vụ</Text>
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
    padding: 20,
    paddingBottom: 35,
  },

  eyebrow: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
    marginTop: 10,
  },

  title: {
    color: colors.text,
    fontSize: 27,
    fontWeight: '900',
    marginTop: 7,
  },

  subtitle: {
    color: colors.textLight,
    fontSize: 13,
    marginTop: 7,
    lineHeight: 20,
  },

  serviceBox: {
    backgroundColor: colors.beachLight,
    padding: 17,
    borderRadius: 15,
    marginTop: 22,
    borderLeftWidth: 4,
    borderLeftColor: colors.ocean,
  },

  serviceLabel: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },

  serviceName: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 8,
  },

  servicePrice: {
    color: colors.textLight,
    fontSize: 12,
    marginTop: 5,
  },

  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
    marginTop: 27,
  },

  timeList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  inputLabel: {
    color: colors.textLight,
    fontSize: 12,
    marginTop: 15,
    marginBottom: 8,
  },

  input: {
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 15,
    paddingVertical: 14,
    color: colors.text,
    fontSize: 14,
  },

  button: {
    backgroundColor: colors.ocean,
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 23,
  },

  buttonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
  },

  backButton: {
    alignItems: 'center',
    paddingVertical: 17,
  },

  backText: {
    color: colors.ocean,
    fontWeight: '700',
    fontSize: 13,
  },
});