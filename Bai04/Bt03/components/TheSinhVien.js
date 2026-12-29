
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import mauSac from '../utils/mauSac';
import { layChuCaiDau, dinhDangDiem, xepLoai } from '../utils/dinhDang';

export default function TheSinhVien({
  sinhVien,
  onXem,
  onSua,
  onXoa,
}) {
  const diem = Number(sinhVien.score);
  const mauDiem = diem >= 8.5
    ? mauSac.xanhLa
    : diem >= 5
      ? mauSac.xanhDuong
      : mauSac.loi;

  return (
    <TouchableOpacity
      style={styles.the}
      activeOpacity={0.85}
      onPress={() => onXem(sinhVien)}
    >
      <View style={styles.hangDau}>
        <View style={styles.avatar}>
          <Text style={styles.chuAvatar}>
            {layChuCaiDau(sinhVien.fullname)}
          </Text>
        </View>

        <View style={styles.thongTin}>
          <Text style={styles.hoTen} numberOfLines={1}>
            {sinhVien.fullname}
          </Text>

          <Text style={styles.maSV}>
            {sinhVien.code}
          </Text>

          <View style={styles.hangLop}>
            <MaterialCommunityIcons
              name="google-classroom"
              size={13}
              color={mauSac.chuPhu}
            />
            <Text style={styles.tenLop}>
              {sinhVien.tenLop}
            </Text>
          </View>
        </View>

        <View style={styles.khuVucDiem}>
          <Text style={[styles.diem, { color: mauDiem }]}>
            {dinhDangDiem(diem)}
          </Text>
          <Text style={styles.xepLoai}>{xepLoai(diem)}</Text>
        </View>
      </View>

      <View style={styles.duongKe} />

      <View style={styles.hangCuoi}>
        <View style={styles.email}>
          <MaterialCommunityIcons
            name="email-outline"
            size={15}
            color={mauSac.chuPhu}
          />
          <Text style={styles.chuEmail} numberOfLines={1}>
            {sinhVien.email}
          </Text>
        </View>

        <View style={styles.nhomNut}>
          <TouchableOpacity
            style={styles.nutSua}
            onPress={(e) => {
              e.stopPropagation();
              onSua(sinhVien);
            }}
          >
            <MaterialCommunityIcons
              name="pencil-outline"
              size={18}
              color={mauSac.xanhDuong}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.nutXoa}
            onPress={(e) => {
              e.stopPropagation();
              onXoa(sinhVien);
            }}
          >
            <MaterialCommunityIcons
              name="trash-can-outline"
              size={18}
              color={mauSac.loi}
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  the: {
    backgroundColor: mauSac.trang,
    padding: 14,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: mauSac.vien,
  },
  hangDau: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: mauSac.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chuAvatar: {
    color: mauSac.trang,
    fontWeight: '900',
    fontSize: 16,
  },
  thongTin: {
    flex: 1,
    marginLeft: 12,
  },
  hoTen: {
    fontSize: 14,
    fontWeight: '800',
    color: mauSac.chuChinh,
  },
  maSV: {
    color: mauSac.xanhDuong,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 3,
  },
  hangLop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 5,
  },
  tenLop: {
    fontSize: 10,
    color: mauSac.chuPhu,
  },
  khuVucDiem: {
    alignItems: 'center',
    minWidth: 47,
  },
  diem: {
    fontSize: 21,
    fontWeight: '900',
  },
  xepLoai: {
    fontSize: 9,
    color: mauSac.chuPhu,
    marginTop: 2,
  },
  duongKe: {
    height: 1,
    backgroundColor: mauSac.vien,
    marginVertical: 12,
  },
  hangCuoi: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  email: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginRight: 5,
  },
  chuEmail: {
    fontSize: 10,
    color: mauSac.chuPhu,
    flex: 1,
  },
  nhomNut: {
    flexDirection: 'row',
    gap: 8,
  },
  nutSua: {
    width: 33,
    height: 33,
    borderRadius: 10,
    backgroundColor: '#EAF3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nutXoa: {
    width: 33,
    height: 33,
    borderRadius: 10,
    backgroundColor: '#FFF0F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
