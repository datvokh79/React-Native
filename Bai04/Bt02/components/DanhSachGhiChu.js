
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import {
  mauSac,
  kichThuoc,
  khoangCach,
} from '../utils/mauSac';

import TheGhiChu from './TheGhiChu';

export default function DanhSachGhiChu({
  danhSach,
  onXem,
  onSua,
  onXoa,
  onLamMoi,
}) {
  const renderGhiChu = ({ item }) => (
    <TheGhiChu
      ghiChu={item}
      onXem={() => onXem(item)}
      onSua={() => onSua(item)}
      onXoa={() => onXoa(item)}
    />
  );

  const hienThiTrong = () => (
    <View style={styles.trong}>
      <View style={styles.bieuTuong}>
        <MaterialCommunityIcons
          name="notebook-outline"
          size={42}
          color={mauSac.nhan}
        />
      </View>

      <Text style={styles.tieuDeTrong}>
        Chưa có ghi chú nào
      </Text>

      <Text style={styles.moTaTrong}>
        Những ý tưởng và điều bạn muốn lưu lại
        sẽ xuất hiện ở đây.
      </Text>
    </View>
  );

  return (
    <FlatList
      data={danhSach}
      renderItem={renderGhiChu}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={hienThiTrong}
      contentContainerStyle={[
        styles.danhSach,
        danhSach.length === 0 && styles.danhSachTrong,
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      refreshing={false}
      onRefresh={onLamMoi}
    />
  );
}

const styles = StyleSheet.create({
  danhSach: {
    paddingHorizontal: khoangCach.lon,
    paddingTop: khoangCach.nho,
    paddingBottom: 110,
  },

  danhSachTrong: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  trong: {
    alignItems: 'center',
    paddingHorizontal: khoangCach.ratLon,
    paddingVertical: khoangCach.cucLon,
  },

  bieuTuong: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#F0DED5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: khoangCach.lon,
  },

  tieuDeTrong: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.lon,
    fontWeight: '700',
    marginBottom: khoangCach.nho,
  },

  moTaTrong: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.binhThuong,
    lineHeight: 23,
    textAlign: 'center',
  },
});
