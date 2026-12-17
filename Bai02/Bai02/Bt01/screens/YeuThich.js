
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import { MAU, KHOANG_CACH, BO_GOC } from '../styles/mauSac';

const DIA_DIEM_YEU_THICH = [
  {
    id: '1',
    ten: 'Bãi biển Nha Trang',
    moTa: 'Biển xanh • Cát trắng',
    khuVuc: 'Đường Trần Phú',
    danhMuc: 'BÃI BIỂN',
    anh: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=800',
  },
  {
    id: '2',
    ten: 'Đảo Hòn Mun',
    moTa: 'Khám phá đại dương',
    khuVuc: 'Vịnh Nha Trang',
    danhMuc: 'BIỂN ĐẢO',
    anh: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
  },
  {
    id: '3',
    ten: 'Tháp Trầm Hương',
    moTa: 'Biểu tượng thành phố',
    khuVuc: 'Quảng trường 2/4',
    danhMuc: 'CHECK-IN',
    anh: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
  },
];

export default function YeuThich() {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Phần đầu trang */}
      <View style={styles.dauTrang}>
        <View>
          <Text style={styles.nhan}>BỘ SƯU TẬP CỦA BẠN</Text>
          <Text style={styles.tieuDe}>Đã yêu là lưu ❤️</Text>
          <Text style={styles.moTaDau}>
            Những nơi bạn muốn quay lại một ngày nào đó.
          </Text>
        </View>

        <View style={styles.iconTim}>
          <Text style={styles.tim}>♥</Text>
        </View>
      </View>

      {/* Thống kê */}
      <View style={styles.thongKe}>
        <View>
          <Text style={styles.soLuong}>
            {DIA_DIEM_YEU_THICH.length}
          </Text>
          <Text style={styles.chuThongKe}>Địa điểm đã lưu</Text>
        </View>

        <View style={styles.duongKe} />

        <View>
          <Text style={styles.soLuong}>NHA TRANG</Text>
          <Text style={styles.chuThongKe}>Thành phố yêu thích</Text>
        </View>
      </View>

      {/* Tiêu đề danh sách */}
      <View style={styles.tieuDeDanhSach}>
        <View>
          <Text style={styles.tieuDeMuc}>Nơi muốn ghé thăm</Text>
          <Text style={styles.phuDe}>
            Lưu giữ những hành trình đáng nhớ
          </Text>
        </View>

        <Text style={styles.sapXep}>MỚI NHẤT ↓</Text>
      </View>

      {/* Danh sách địa điểm */}
      {DIA_DIEM_YEU_THICH.map((item) => (
        <Pressable key={item.id} style={styles.theDiaDiem}>
          <Image
            source={{ uri: item.anh }}
            style={styles.anhDiaDiem}
          />

          <View style={styles.thongTin}>
            <Text style={styles.danhMuc}>{item.danhMuc}</Text>
            <Text style={styles.tenDiaDiem}>{item.ten}</Text>
            <Text style={styles.moTaDiaDiem}>{item.moTa}</Text>

            <View style={styles.viTri}>
              <Text style={styles.iconViTri}>⌖</Text>
              <Text style={styles.khuVuc}>{item.khuVuc}</Text>
            </View>
          </View>

          <View style={styles.nutTim}>
            <Text style={styles.timNho}>♥</Text>
          </View>
        </Pressable>
      ))}

      {/* Lời nhắn cuối trang */}
      <View style={styles.loiNhan}>
        <Text style={styles.ngoiSao}>✦</Text>
        <Text style={styles.loiNhanText}>
          Mỗi địa điểm là một câu chuyện.
          {'\n'}Hãy để Nha Trang lưu giữ những kỷ niệm của bạn!
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MAU.nen,
  },

  dauTrang: {
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  nhan: {
    color: MAU.do,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  tieuDe: {
    color: MAU.chu,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 8,
  },

  moTaDau: {
    color: MAU.chuPhu,
    fontSize: 12,
    marginTop: 7,
  },

  iconTim: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: MAU.doNhat,
    justifyContent: 'center',
    alignItems: 'center',
  },

  tim: {
    fontSize: 28,
    color: MAU.do,
  },

  thongKe: {
    marginHorizontal: 22,
    padding: 18,
    borderRadius: BO_GOC.lon,
    backgroundColor: MAU.bienDam,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 22,
  },

  soLuong: {
    color: MAU.vang,
    fontSize: 21,
    fontWeight: '900',
  },

  chuThongKe: {
    color: '#D8EDF4',
    fontSize: 11,
    marginTop: 5,
  },

  duongKe: {
    width: 1,
    height: 38,
    backgroundColor: '#6B9BAD',
  },

  tieuDeDanhSach: {
    marginHorizontal: 22,
    marginTop: 28,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  tieuDeMuc: {
    color: MAU.chu,
    fontSize: 18,
    fontWeight: '900',
  },

  phuDe: {
    color: MAU.chuPhu,
    fontSize: 11,
    marginTop: 4,
  },

  sapXep: {
    color: MAU.bien,
    fontSize: 9,
    fontWeight: '900',
  },

  theDiaDiem: {
    marginHorizontal: 22,
    marginBottom: 14,
    padding: 10,
    borderRadius: BO_GOC.lon,
    backgroundColor: MAU.trang,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },

  anhDiaDiem: {
    width: 105,
    height: 112,
    borderRadius: BO_GOC.vua,
    backgroundColor: MAU.bienNhat,
  },

  thongTin: {
    flex: 1,
    paddingLeft: 12,
  },

  danhMuc: {
    color: MAU.do,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },

  tenDiaDiem: {
    color: MAU.chu,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 7,
  },

  moTaDiaDiem: {
    color: MAU.chuPhu,
    fontSize: 11,
    marginTop: 5,
  },

  viTri: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  iconViTri: {
    color: MAU.bien,
    fontSize: 16,
    marginRight: 4,
  },

  khuVuc: {
    color: MAU.chuPhu,
    fontSize: 10,
  },

  nutTim: {
    position: 'absolute',
    right: 17,
    top: 17,
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: MAU.doNhat,
    justifyContent: 'center',
    alignItems: 'center',
  },

  timNho: {
    color: MAU.do,
    fontSize: 15,
  },

  loiNhan: {
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 10,
    paddingBottom: 28,
  },

  ngoiSao: {
    color: MAU.vang,
    fontSize: 24,
  },

  loiNhanText: {
    color: MAU.chuPhu,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 7,
  },
});
