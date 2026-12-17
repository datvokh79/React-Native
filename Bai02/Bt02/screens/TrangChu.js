import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import Header from '../components/Header';
import StatCard from '../components/StatCard';
import CourseCard from '../components/CourseCard';

import monHoc from '../data/monHoc';
import { MAU, KHOANG_CACH } from '../styles/mauSac';

export default function TrangChu() {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.noiDung}
      >
        {/* Phần đầu trang */}
        <Header />

        {/* Khu vực thống kê */}
        <View style={styles.tieuDeKhuVuc}>
          <View>
            <Text style={styles.nhan}>TỔNG QUAN</Text>
            <Text style={styles.tieuDe}>Tiến độ học tập</Text>
          </View>

          <Text style={styles.kyHieu}>01 / 06</Text>
        </View>

        <View style={styles.danhSachThongKe}>
          <StatCard
            soLuong={monHoc.length}
            tieuDe="Tổng môn học"
            mauNen={MAU.giay}
            mauSo={MAU.nau}
          />

          <StatCard
            soLuong={monHoc.filter(
              item => item.trangThai === 'Đang học'
            ).length}
            tieuDe="Đang học"
            mauNen={MAU.camNhat}
            mauSo={MAU.cam}
          />

          <StatCard
            soLuong={monHoc.filter(
              item => item.trangThai === 'Hoàn thành'
            ).length}
            tieuDe="Hoàn thành"
            mauNen={MAU.xanhNhat}
            mauSo={MAU.xanhReu}
          />
        </View>

        {/* Danh sách môn học */}
        <View style={styles.khuVucMonHoc}>
          <View style={styles.tieuDeKhuVuc}>
            <View>
              <Text style={styles.nhan}>THƯ VIỆN HỌC TẬP</Text>
              <Text style={styles.tieuDe}>Môn học của tôi</Text>
            </View>

            <Text style={styles.soLuongMon}>
              {String(monHoc.length).padStart(2, '0')} MÔN
            </Text>
          </View>

          {monHoc.map((item, index) => (
            <CourseCard
              key={item.id}
              monHoc={item}
              index={index}
            />
          ))}
        </View>

        <Text style={styles.chanTrang}>
          CAMPUS NOTE · HÀNH TRÌNH TRI THỨC
        </Text>
      </ScrollView>

      {/* Thanh điều hướng dưới */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MAU.nen,
  },

  noiDung: {
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },

  tieuDeKhuVuc: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: KHOANG_CACH.vua,
  },

  nhan: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: MAU.nauNhat,
    marginBottom: 6,
  },

  tieuDe: {
    fontSize: 21,
    fontWeight: '800',
    color: MAU.nau,
  },

  kyHieu: {
    fontSize: 11,
    fontWeight: '700',
    color: MAU.cam,
    marginBottom: 4,
  },

  danhSachThongKe: {
    flexDirection: 'row',
    marginBottom: KHOANG_CACH.ratLon,
  },

  khuVucMonHoc: {
    marginTop: 4,
  },

  soLuongMon: {
    fontSize: 10,
    fontWeight: '800',
    color: MAU.nauNhat,
    marginBottom: 4,
  },

  chanTrang: {
    textAlign: 'center',
    fontSize: 9,
    letterSpacing: 1.5,
    color: MAU.nauNhat,
    marginTop: 12,
    marginBottom: 10,
  },
});