import React from 'react';
import {
  View,
  Text,
  Image,
  Alert,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { mau } from '../utils/mauSac';
import { km } from '../utils/dinhDang';

export default function CaNhan({ trips }) {
  // Tính tổng quãng đường của các hành trình
  const tongQuangDuong = trips.reduce(
    (tong, hanhTrinh) => tong + hanhTrinh.distance,
    0
  );

  // Hiển thị thông tin ứng dụng
  const gioiThieu = () => {
    Alert.alert(
      'CoastTrack',
      'Nhật ký hành trình GPS · Bt07\n' +
      'Phiên bản 1.0.0\n' +
      'Dữ liệu lưu trên thiết bị.'
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Phần thông tin cá nhân */}
      <LinearGradient
        colors={['#6664F6', '#D9A8EE', '#F5F1FC']}
        style={styles.header}
      >
        <Image
          source={require('../assets/avatar.png')}
          style={styles.avatar}
        />

        <Text style={styles.hoTen}>
          Võ Tiến Đạt
        </Text>

        <Text style={styles.moTa}>
          Sinh viên · CNTT
        </Text>
      </LinearGradient>

      {/* Nội dung trang cá nhân */}
      <View style={styles.noiDung}>
        <View style={styles.theThongKe}>
          <Text style={styles.tieuDe}>
            Thống kê hành trình
          </Text>

          <Text style={styles.thongTin}>
            Số hành trình: {trips.length}
          </Text>

          <Text style={styles.quangDuong}>
            {km(tongQuangDuong)}
          </Text>
        </View>

        {/* Giới thiệu ứng dụng */}
        <Text
          style={styles.nutGioiThieu}
          onPress={gioiThieu}
        >
          ⓘ   Giới thiệu ứng dụng  ›
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mau.nen,
  },

  header: {
    alignItems: 'center',
    padding: 26,
    gap: 10,
  },

  avatar: {
    width: 88,
    height: 88,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: 'white',
  },

  hoTen: {
    fontSize: 25,
    fontWeight: '900',
    color: mau.chu,
  },

  moTa: {
    color: mau.chu,
  },

  noiDung: {
    padding: 18,
    gap: 14,
  },

  theThongKe: {
    backgroundColor: 'white',
    borderRadius: 22,
    padding: 20,
    gap: 8,
  },

  tieuDe: {
    fontSize: 18,
    fontWeight: '800',
    color: mau.chu,
  },

  thongTin: {
    color: mau.phu,
  },

  quangDuong: {
    fontSize: 26,
    fontWeight: '900',
    color: mau.tim,
  },

  nutGioiThieu: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 18,
    color: mau.chu,
    fontWeight: '700',
  },
});