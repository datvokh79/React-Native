import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { mau } from '../utils/mauSac';
import { km, gio, thoiGian } from '../utils/dinhDang';

export default function LichSu({ trips, onSelect }) {
  // Tính tổng quãng đường đã lưu
  const tongQuangDuong = trips.reduce(
    (tong, hanhTrinh) => tong + hanhTrinh.distance,
    0
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Phần tiêu đề và thống kê */}
      <LinearGradient
        colors={['#B7B4FF', '#F5D4EC', '#F5F1FC']}
        style={styles.header}
      >
        <Text style={styles.tieuDe}>
          Lịch sử hành trình
        </Text>

        <Text style={styles.moTa}>
          Các chuyến đi đã lưu trên thiết bị
        </Text>

        <View style={styles.theThongKe}>
          <View>
            <Text style={styles.nhanThongKe}>
              Tổng quãng đường
            </Text>

            <Text style={styles.giaTriThongKe}>
              {km(tongQuangDuong)}
            </Text>
          </View>

          <View>
            <Text style={styles.nhanThongKe}>
              Số hành trình
            </Text>

            <Text style={styles.giaTriThongKe}>
              {trips.length}
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Danh sách hành trình */}
      <View style={styles.noiDung}>
        <Text style={styles.tieuDeDanhSach}>
          Chuyến đi đã lưu
        </Text>

        {trips.length === 0 && (
          <Text style={styles.thongBaoTrong}>
            Chưa có hành trình nào. Hãy bắt đầu ghi hành trình trên bản đồ.
          </Text>
        )}

        {trips.map((trip, index) => (
          <Pressable
            key={trip.id}
            onPress={() => onSelect(trip)}
            style={styles.theHanhTrinh}
          >
            <View style={styles.khungBieuTuong}>
              <Ionicons
                name="navigate"
                size={25}
                color={mau.tim}
              />
            </View>

            <View style={styles.thongTinHanhTrinh}>
              <Text style={styles.tenHanhTrinh}>
                Hành trình {trips.length - index}
              </Text>

              <Text style={styles.ngayGio}>
                {gio(trip.start)}
              </Text>

              <Text style={styles.quangDuong}>
                {km(trip.distance)} ·{' '}
                {thoiGian(trip.end - trip.start)}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={mau.phu}
            />
          </Pressable>
        ))}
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
    padding: 22,
    paddingTop: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  tieuDe: {
    fontSize: 28,
    fontWeight: 'bold',
    color: mau.chu,
  },

  moTa: {
    fontSize: 14,
    color: mau.phu,
    marginTop: 6,
  },

  theThongKe: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: mau.trang,
    borderRadius: 20,
    padding: 18,
    marginTop: 20,
  },

  nhanThongKe: {
    fontSize: 13,
    color: mau.phu,
  },

  giaTriThongKe: {
    fontSize: 22,
    fontWeight: 'bold',
    color: mau.tim,
    marginTop: 5,
  },

  noiDung: {
    padding: 16,
    paddingBottom: 20,
    gap: 12,
  },

  tieuDeDanhSach: {
    fontSize: 20,
    fontWeight: '700',
    color: mau.chu,
    marginBottom: 4,
  },

  thongBaoTrong: {
    fontSize: 14,
    lineHeight: 22,
    color: mau.phu,
    backgroundColor: mau.trang,
    borderRadius: 16,
    padding: 18,
    textAlign: 'center',
  },

  theHanhTrinh: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: mau.trang,
    borderRadius: 18,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: mau.vien,
  },

  khungBieuTuong: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: mau.timNhat,
    alignItems: 'center',
    justifyContent: 'center',
  },

  thongTinHanhTrinh: {
    flex: 1,
    gap: 4,
  },

  tenHanhTrinh: {
    fontSize: 16,
    fontWeight: '700',
    color: mau.chu,
  },

  ngayGio: {
    fontSize: 13,
    color: mau.phu,
  },

  quangDuong: {
    fontSize: 14,
    fontWeight: '600',
    color: mau.tim,
  },
});