import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { MAU } from '../styles/mauSac';
import { DANH_SACH_CAU_CHUYEN } from '../data/cauChuyen';

import AnhNoiBat from '../components/AnhNoiBat';
import TheCauChuyen from '../components/TheCauChuyen';

export default function HomeScreen({ navigation }) {
  const cauChuyenNoiBat = DANH_SACH_CAU_CHUYEN[0];

  return (
    <ScrollView
      style={styles.manHinh}
      contentContainerStyle={styles.noiDung}
      showsVerticalScrollIndicator={false}
    >
      {/* Phần thương hiệu */}
      <View style={styles.dauTrang}>
        <View>
          <Text style={styles.logo}>
            FRAMELOG.
          </Text>

          <Text style={styles.phuDe}>
            STREET PHOTOGRAPHY JOURNAL
          </Text>
        </View>

        <View style={styles.cham} />
      </View>

      {/* Giới thiệu */}
      <View style={styles.gioiThieu}>
        <Text style={styles.nhan}>
          VISUAL DIARY / 2026
        </Text>

        <Text style={styles.tieuDe}>
          Streets have{'\n'}
          <Text style={styles.tieuDeCam}>
            stories.
          </Text>
        </Text>

        <Text style={styles.moTa}>
          Lưu giữ những khoảnh khắc bình dị của thành phố qua góc nhìn nhiếp ảnh.
        </Text>
      </View>

      {/* Ảnh nổi bật */}
      <AnhNoiBat
        item={cauChuyenNoiBat}
        onPress={() =>
          navigation.navigate('Detail', {
            story: cauChuyenNoiBat,
          })
        }
      />

      {/* Danh sách mới nhất */}
      <View style={styles.khuVucDanhSach}>
        <View style={styles.hangTieuDe}>
          <Text style={styles.tieuDeNho}>
            MỚI NHẤT
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('List')}
          >
            <Text style={styles.xemTatCa}>
              XEM TẤT CẢ ↗
            </Text>
          </TouchableOpacity>
        </View>

        {DANH_SACH_CAU_CHUYEN.slice(1, 3).map((item) => (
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

      {/* Chân trang */}
      <View style={styles.chanTrang}>
        <Text style={styles.chanLogo}>
          FRAMELOG STORIES
        </Text>

        <Text style={styles.chanMoTa}>
          MADE TO CAPTURE MOMENTS.
        </Text>
      </View>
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

  dauTrang: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    color: MAU.trang,
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 2,
  },

  phuDe: {
    color: MAU.chuPhu,
    fontSize: 8,
    letterSpacing: 2,
    marginTop: 5,
  },

  cham: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: MAU.cam,
  },

  gioiThieu: {
    marginTop: 45,
  },

  nhan: {
    color: MAU.vang,
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 15,
  },

  tieuDe: {
    color: MAU.trang,
    fontSize: 43,
    fontWeight: '900',
    lineHeight: 48,
  },

  tieuDeCam: {
    color: MAU.cam,
  },

  moTa: {
    color: MAU.chuPhu,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 15,
    maxWidth: 290,
  },

  khuVucDanhSach: {
    marginTop: 40,
  },

  hangTieuDe: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  tieuDeNho: {
    color: MAU.trang,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  xemTatCa: {
    color: MAU.cam,
    fontSize: 10,
    fontWeight: 'bold',
  },

  chanTrang: {
    borderTopWidth: 1,
    borderColor: MAU.vien,
    paddingVertical: 25,
    marginTop: 25,
    alignItems: 'center',
  },

  chanLogo: {
    color: MAU.trang,
    fontWeight: 'bold',
    letterSpacing: 2,
    fontSize: 12,
  },

  chanMoTa: {
    color: MAU.chuPhu,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 7,
  },
});