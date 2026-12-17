
import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

import DauTrang from '../components/DauTrang';
import AnhNoiBat from '../components/AnhNoiBat';
import DanhMuc from '../components/DanhMuc';
import NoiBat from '../components/NoiBat';
import { MAU } from '../styles/mauSac';

export default function TrangChu() {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <DauTrang />
      <AnhNoiBat />

      <View style={styles.khuVuc}>
        <Text style={styles.tieuDe}>Khám phá theo sở thích</Text>
        <Text style={styles.moTa}>
          Chọn điều bạn muốn trải nghiệm
        </Text>
      </View>

      <DanhMuc />
      <NoiBat />

      <View style={styles.loiKet}>
        <Text style={styles.loiKetChu}>
          NHA TRANG ƠI! · HẸN BẠN Ở BIỂN XANH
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
  khuVuc: {
    marginHorizontal: 20,
    marginTop: 28,
  },
  tieuDe: {
    fontSize: 19,
    fontWeight: '900',
    color: MAU.chu,
  },
  moTa: {
    color: MAU.chuPhu,
    fontSize: 12,
    marginTop: 4,
  },
  loiKet: {
    padding: 25,
    alignItems: 'center',
  },
  loiKetChu: {
    color: MAU.bien,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
