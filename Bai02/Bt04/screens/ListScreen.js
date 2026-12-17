import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { MAU } from '../styles/mauSac';
import { DANH_SACH_CAU_CHUYEN } from '../data/cauChuyen';

import TheCauChuyen from '../components/TheCauChuyen';
import NutQuayLai from '../components/NutQuayLai';

export default function ListScreen({ navigation }) {
  return (
    <ScrollView
      style={styles.manHinh}
      contentContainerStyle={styles.noiDung}
      showsVerticalScrollIndicator={false}
    >
      <NutQuayLai
        onPress={() => navigation.goBack()}
      />

      <Text style={styles.nhan}>
        THE COLLECTION / 001
      </Text>

      <Text style={styles.tieuDe}>
        Stories{'\n'}Archive.
      </Text>

      <Text style={styles.moTa}>
        Những khoảnh khắc được lưu giữ qua từng khung hình.
      </Text>

      {/* Thống kê */}
      <View style={styles.thongKe}>
        <Text style={styles.soLuong}>
          {String(DANH_SACH_CAU_CHUYEN.length).padStart(2, '0')}
        </Text>

        <Text style={styles.chuThongKe}>
          CÂU CHUYỆN ĐƯỢC LƯU GIỮ
        </Text>
      </View>

      {/* Danh sách câu chuyện */}
      <View style={styles.danhSach}>
        {DANH_SACH_CAU_CHUYEN.map((item) => (
          <TheCauChuyen
            key={item.id}
            item={item}
            onPress={() =>
              navigation.navigate('Detail', {
                story: item,
              })
            }
          />
        ))}
      </View>

      <Text style={styles.chanTrang}>
        FRAMELOG STORIES — 2026
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  manHinh: {
    flex: 1,
    backgroundColor: MAU.nen,
  },

  noiDung: {
    padding: 22,
    paddingTop: 55,
  },

  nhan: {
    color: MAU.vang,
    fontSize: 10,
    letterSpacing: 2,
  },

  tieuDe: {
    color: MAU.trang,
    fontSize: 43,
    fontWeight: '900',
    lineHeight: 49,
    marginTop: 12,
  },

  moTa: {
    color: MAU.chuPhu,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 15,
  },

  thongKe: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: MAU.vien,
    paddingVertical: 18,
    marginTop: 30,
    marginBottom: 25,
  },

  soLuong: {
    color: MAU.cam,
    fontSize: 30,
    fontWeight: '900',
    marginRight: 13,
  },

  chuThongKe: {
    color: MAU.chuPhu,
    fontSize: 10,
    letterSpacing: 1.5,
  },

  danhSach: {
    marginTop: 5,
  },

  chanTrang: {
    textAlign: 'center',
    color: MAU.chuPhu,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 20,
    marginBottom: 20,
  },
});