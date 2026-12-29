
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { mauSac, kichThuoc, khoangCach } from '../utils/mauSac';
import { dinhDangNgay } from '../utils/dinhDangNgay';

export default function DauTrang({ onMoSaoLuu }) {
  const ngayHomNay = dinhDangNgay(new Date());

  return (
    <View style={styles.container}>
      <View style={styles.hangDau}>
        <View>
          <Text style={styles.logo}>MARGIN.</Text>
          <Text style={styles.phuDe}>
            YOUR PERSONAL NOTEBOOK
          </Text>
        </View>

        <Pressable
          onPress={onMoSaoLuu}
          style={({ pressed }) => [
            styles.nutSaoLuu,
            pressed && styles.nutNhan,
          ]}
        >
          <MaterialCommunityIcons
            name="archive-arrow-down-outline"
            size={22}
            color={mauSac.nhan}
          />
        </Pressable>
      </View>

      <View style={styles.duongKe} />

      <View style={styles.hangDuoi}>
        <View>
          <Text style={styles.ngay}>{ngayHomNay}</Text>
          <Text style={styles.moTa}>
            Lưu giữ những điều đáng nhớ.
          </Text>
        </View>

        <MaterialCommunityIcons
          name="notebook-outline"
          size={29}
          color={mauSac.nhan}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: khoangCach.lon,
    paddingTop: khoangCach.lon,
    paddingBottom: khoangCach.vua,
  },

  hangDau: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: 1.5,
    color: mauSac.chuChinh,
  },

  phuDe: {
    fontSize: 9,
    letterSpacing: 2,
    color: mauSac.chuPhu,
    marginTop: 3,
    fontWeight: '600',
  },

  nutSaoLuu: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: mauSac.nenNhap,
    justifyContent: 'center',
    alignItems: 'center',
  },

  nutNhan: {
    opacity: 0.65,
  },

  duongKe: {
    height: 1,
    backgroundColor: mauSac.duongVien,
    marginVertical: khoangCach.lon,
  },

  hangDuoi: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  ngay: {
    fontSize: kichThuoc.nho,
    color: mauSac.nhan,
    fontWeight: '700',
  },

  moTa: {
    fontSize: kichThuoc.nho,
    color: mauSac.chuPhu,
    marginTop: 5,
  },
});
