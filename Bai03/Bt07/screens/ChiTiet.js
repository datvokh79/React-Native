import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import BanDo from '../components/BanDo';
import NutBam from '../components/NutBam';

import { mau } from '../utils/mauSac';
import { km, gio, thoiGian } from '../utils/dinhDang';

export default function ChiTiet({
  trip,
  onBack,
  onDelete,
}) {
  // Sao chép thông tin hành trình
  const saoChep = async () => {
    const diemCuoi = trip.points[trip.points.length - 1];

    const toaDo = diemCuoi
      ? `${diemCuoi.latitude}, ${diemCuoi.longitude}`
      : 'Chưa có';

    const noiDung = [
      `Bắt đầu: ${gio(trip.start)}`,
      `Kết thúc: ${gio(trip.end)}`,
      `Quãng đường: ${km(trip.distance)}`,
      `Tọa độ cuối: ${toaDo}`,
    ].join('\n');

    await Clipboard.setStringAsync(noiDung);

    Alert.alert('Đã sao chép thông tin');
  };

  // Xác nhận trước khi xóa hành trình
  const xacNhanXoa = () => {
    Alert.alert(
      'Xóa hành trình?',
      'Dữ liệu sẽ bị xóa khỏi thiết bị.',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: onDelete,
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.noiDung}
      showsVerticalScrollIndicator={false}
    >
      {/* Nút quay lại */}
      <Text
        onPress={onBack}
        style={styles.nutQuayLai}
      >
        ‹  Quay lại
      </Text>

      {/* Tiêu đề màn hình */}
      <Text style={styles.tieuDe}>
        Chi tiết hành trình
      </Text>

      {/* Bản đồ hành trình */}
      <BanDo
        diem={trip.points}
        height={260}
        compact
      />

      {/* Thông tin hành trình */}
      <View style={styles.theThongTin}>
        <Text style={styles.quangDuong}>
          {km(trip.distance)}
        </Text>

        <Text style={styles.thoiLuong}>
          Thời gian: {thoiGian(trip.end - trip.start)}
        </Text>

        <Text style={styles.thongTinPhu}>
          Bắt đầu: {gio(trip.start)}
        </Text>

        <Text style={styles.thongTinPhu}>
          Kết thúc: {gio(trip.end)}
        </Text>

        <Text style={styles.thongTinPhu}>
          Độ chính xác cuối:{' '}
          {trip.accuracy != null
            ? `${Math.round(trip.accuracy)} m`
            : '—'}
        </Text>
      </View>

      {/* Các nút thao tác */}
      <NutBam
        text="Sao chép thông tin"
        icon="copy"
        onPress={saoChep}
      />

      <NutBam
        text="Xóa hành trình"
        icon="trash"
        doMau
        onPress={xacNhanXoa}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mau.nen,
  },

  noiDung: {
    padding: 18,
    gap: 15,
  },

  nutQuayLai: {
    color: mau.tim,
    fontWeight: '700',
    fontSize: 16,
  },

  tieuDe: {
    fontSize: 26,
    fontWeight: '900',
    color: mau.chu,
  },

  theThongTin: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 22,
    gap: 12,
  },

  quangDuong: {
    fontSize: 30,
    fontWeight: '900',
    color: mau.tim,
  },

  thoiLuong: {
    color: mau.chu,
  },

  thongTinPhu: {
    color: mau.phu,
  },
});