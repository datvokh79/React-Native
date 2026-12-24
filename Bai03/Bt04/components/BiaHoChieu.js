import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { mau } from '../styles/BangMau';
import {
  NenHoaVan,
  BieuTuongHocThuat,
} from './HoaVan';

export default function BiaHoChieu({
  moHoSo,
}) {
  return (
    <ScrollView
      style={styles.manHinh}
      contentContainerStyle={styles.noiDung}
    >
      <View style={styles.bia}>
        <NenHoaVan bia />

        <View style={styles.noiDungBia}>
          <Text style={styles.nhan}>
            CAMPUS IDENTITY
          </Text>

          <View style={styles.bieuTuong}>
            <BieuTuongHocThuat kichThuoc={140} />
          </View>

          <Text style={styles.tieuDe}>
            CAMPUS PASSPORT
          </Text>

          <Text style={styles.tiengViet}>
            HỘ CHIẾU SINH VIÊN
          </Text>

          <View style={styles.duongKe} />

          <Text style={styles.moTa}>
            STUDENT IDENTITY
          </Text>

          <View style={styles.khoangTrong} />

          <Ionicons
            name="school-outline"
            size={42}
            color={mau.vangDong}
          />

          <Text style={styles.truong}>
            CĐ KỸ THUẬT CÔNG NGHỆ
          </Text>

          <Text style={styles.diaDiem}>
            NHA TRANG · VIỆT NAM
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.nut}
        onPress={moHoSo}
      >
        <Ionicons
          name="book-outline"
          size={21}
          color={mau.navy}
        />

        <Text style={styles.chuNut}>
          Mở hộ chiếu
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  manHinh: {
    flex: 1,
    backgroundColor: mau.navy,
  },
  noiDung: {
    flexGrow: 1,
    padding: 22,
    justifyContent: 'center',
  },
  bia: {
    minHeight: 490,
    backgroundColor: mau.navyNhat,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: mau.vangDong,
  },
  noiDungBia: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 34,
  },
  nhan: {
    color: mau.vangDong,
    fontSize: 11,
    letterSpacing: 3,
  },
  bieuTuong: {
    marginTop: 32,
    marginBottom: 14,
  },
  tieuDe: {
    fontFamily: 'serif',
    fontSize: 28,
    fontWeight: 'bold',
    color: mau.vangSang,
    textAlign: 'center',
    letterSpacing: 1,
  },
  tiengViet: {
    fontFamily: 'serif',
    fontSize: 18,
    color: mau.vangSang,
    marginTop: 8,
    textAlign: 'center',
  },
  duongKe: {
    width: 90,
    height: 1,
    backgroundColor: mau.vangDong,
    marginVertical: 18,
  },
  moTa: {
    fontSize: 11,
    letterSpacing: 3,
    color: mau.vangDong,
  },
  khoangTrong: {
    flex: 1,
    minHeight: 50,
  },
  truong: {
    color: mau.vangSang,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 10,
  },
  diaDiem: {
    color: mau.vangDong,
    fontSize: 11,
    letterSpacing: 1,
    marginTop: 5,
  },
  nut: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    backgroundColor: mau.vangSang,
    padding: 16,
    borderRadius: 14,
    marginTop: 20,
  },
  chuNut: {
    color: mau.navy,
    fontSize: 16,
    fontWeight: 'bold',
  },
});