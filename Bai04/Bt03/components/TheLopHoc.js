
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import mauSac from '../utils/mauSac';

export default function TheLopHoc({
  lop,
  onSua,
  onXoa,
}) {
  const soLuong = Number(lop.soSinhVien || 0);

  return (
    <View style={styles.the}>
      <View style={styles.hangDau}>
        <View style={styles.bieuTuong}>
          <MaterialCommunityIcons
            name="google-classroom"
            size={27}
            color={mauSac.xanhNgoc}
          />
        </View>

        <View style={styles.thongTin}>
          <Text style={styles.tenLop} numberOfLines={1}>
            {lop.name}
          </Text>

          <Text style={styles.maLop}>
            Mã lớp: LH{String(lop.id).padStart(3, '0')}
          </Text>
        </View>

        <View style={styles.nhanTrangThai}>
          <View style={styles.chamTrangThai} />
          <Text style={styles.chuTrangThai}>Đang hoạt động</Text>
        </View>
      </View>

      <View style={styles.duongKe} />

      <View style={styles.hangCuoi}>
        <View style={styles.soSinhVien}>
          <MaterialCommunityIcons
            name="account-group-outline"
            size={19}
            color={mauSac.chuPhu}
          />

          <Text style={styles.soLuong}>
            {soLuong} sinh viên
          </Text>
        </View>

        <View style={styles.nhomNut}>
          <TouchableOpacity
            style={styles.nutSua}
            onPress={() => onSua(lop)}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name="pencil-outline"
              size={19}
              color={mauSac.xanhDuong}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.nutXoa}
            onPress={() => onXoa(lop)}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name="trash-can-outline"
              size={19}
              color={mauSac.loi}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  the: {
    backgroundColor: mauSac.trang,
    borderRadius: 18,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: mauSac.vien,
  },

  hangDau: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  bieuTuong: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: mauSac.xanhNgocNhat,
    alignItems: 'center',
    justifyContent: 'center',
  },

  thongTin: {
    flex: 1,
    marginLeft: 12,
    marginRight: 5,
  },

  tenLop: {
    fontSize: 15,
    fontWeight: '800',
    color: mauSac.chuChinh,
  },

  maLop: {
    color: mauSac.chuPhu,
    fontSize: 11,
    marginTop: 5,
  },

  nhanTrangThai: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E7F8F0',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 20,
  },

  chamTrangThai: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#36B994',
    marginRight: 5,
  },

  chuTrangThai: {
    fontSize: 9,
    color: '#26966E',
    fontWeight: '700',
  },

  duongKe: {
    height: 1,
    backgroundColor: mauSac.vien,
    marginVertical: 13,
  },

  hangCuoi: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  soSinhVien: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  soLuong: {
    fontSize: 12,
    color: mauSac.chuPhu,
    fontWeight: '600',
  },

  nhomNut: {
    flexDirection: 'row',
    gap: 9,
  },

  nutSua: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: '#EAF3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  nutXoa: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: '#FFF0F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
