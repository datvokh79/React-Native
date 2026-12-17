import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import CourseCard from '../components/CourseCard';
import monHoc from '../data/monHoc';
import { MAU, KHOANG_CACH } from '../styles/mauSac';

export default function MonHoc() {
  const dangHoc = monHoc.filter(
    item => item.trangThai === 'Đang học'
  ).length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.noiDung}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.nhan}>KHÔNG GIAN HỌC TẬP</Text>
      <Text style={styles.tieuDe}>Môn học</Text>
      <Text style={styles.moTa}>
        Theo dõi hành trình chinh phục kiến thức của bạn.
      </Text>

      <View style={styles.theTongQuan}>
        <View>
          <Text style={styles.soLon}>
            {String(monHoc.length).padStart(2, '0')}
          </Text>
          <Text style={styles.chuNho}>MÔN HỌC CỦA TÔI</Text>
        </View>

        <View style={styles.duongKe} />

        <View>
          <Text style={styles.soLonCam}>
            {String(dangHoc).padStart(2, '0')}
          </Text>
          <Text style={styles.chuNho}>ĐANG THEO HỌC</Text>
        </View>
      </View>

      <View style={styles.hangTieuDe}>
        <Text style={styles.tieuDeDanhSach}>Danh sách môn học</Text>
        <Text style={styles.demMon}>01 — 06</Text>
      </View>

      {monHoc.map((item, index) => (
        <CourseCard
          key={item.id}
          monHoc={item}
          index={index}
        />
      ))}

      <Text style={styles.chanTrang}>
        CAMPUS NOTE · STUDY COLLECTION
      </Text>
    </ScrollView>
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
    paddingBottom: 30,
  },

  nhan: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: MAU.nauNhat,
    marginBottom: 10,
  },

  tieuDe: {
    fontSize: 32,
    fontWeight: '800',
    color: MAU.nau,
  },

  moTa: {
    fontSize: 13,
    color: MAU.nauNhat,
    marginTop: 8,
    lineHeight: 20,
  },

  theTongQuan: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: MAU.giay,
    borderWidth: 1,
    borderColor: MAU.vien,
    borderRadius: 18,
    padding: 20,
    marginTop: 26,
    marginBottom: 30,
  },

  soLon: {
    fontSize: 34,
    fontWeight: '800',
    color: MAU.nau,
  },

  soLonCam: {
    fontSize: 34,
    fontWeight: '800',
    color: MAU.cam,
  },

  chuNho: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    color: MAU.nauNhat,
    marginTop: 5,
  },

  duongKe: {
    width: 1,
    height: 45,
    backgroundColor: MAU.vien,
    marginHorizontal: 30,
  },

  hangTieuDe: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  tieuDeDanhSach: {
    fontSize: 18,
    fontWeight: '800',
    color: MAU.nau,
  },

  demMon: {
    fontSize: 10,
    fontWeight: '700',
    color: MAU.cam,
  },

  chanTrang: {
    textAlign: 'center',
    fontSize: 9,
    letterSpacing: 1.3,
    color: MAU.nauNhat,
    marginTop: 12,
  },
});