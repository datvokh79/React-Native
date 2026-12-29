
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import { mauSac, kichThuoc, khoangCach, boGoc } from '../utils/mauSac';
import { danhMuc } from '../utils/danhMuc';

export default function TheThongKe({
  thongKe,
  danhMucDangChon,
  onChonDanhMuc,
}) {
  const cacThe = [
    {
      id: 'all',
      name: 'Tất cả',
      icon: 'notebook-outline',
      color: mauSac.chuChinh,
      background: '#EAE3D5',
    },
    ...danhMuc,
  ];

  return (
    <View style={styles.container}>
      <View style={styles.tieuDe}>
        <Text style={styles.tieuDeChinh}>
          SỔ TAY CỦA TÔI
        </Text>

        <Text style={styles.moTa}>
          Những ghi chép được lưu lại.
        </Text>
      </View>

      <View style={styles.luoi}>
        {cacThe.map((item) => {
          const dangChon = danhMucDangChon === item.id;
          const soLuong = thongKe[item.id] || 0;

          return (
            <Pressable
              key={item.id}
              onPress={() => onChonDanhMuc(item.id)}
              style={({ pressed }) => [
                styles.the,
                { backgroundColor: item.background },
                dangChon && styles.theDangChon,
                pressed && styles.theNhan,
              ]}
            >
              <View style={styles.hangThe}>
                <MaterialCommunityIcons
                  name={item.icon}
                  size={20}
                  color={item.color}
                />

                <Text style={[styles.soLuong, { color: item.color }]}>
                  {String(soLuong).padStart(2, '0')}
                </Text>
              </View>

              <Text style={styles.tenDanhMuc}>
                {item.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: khoangCach.lon,
    marginTop: khoangCach.vua,
  },

  tieuDe: {
    marginBottom: khoangCach.vua,
  },

  tieuDeChinh: {
    fontSize: kichThuoc.tieuDe,
    fontWeight: '800',
    color: mauSac.chuChinh,
    letterSpacing: -0.8,
  },

  moTa: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.nho,
    marginTop: 5,
  },

  luoi: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: khoangCach.nho,
  },

  the: {
    width: '31%',
    minHeight: 91,
    padding: khoangCach.vua,
    borderRadius: boGoc.vua,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'transparent',
  },

  theDangChon: {
    borderColor: mauSac.nhan,
    borderWidth: 1.5,
  },

  theNhan: {
    opacity: 0.75,
  },

  hangThe: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  soLuong: {
    fontSize: kichThuoc.binhThuong,
    fontWeight: '800',
  },

  tenDanhMuc: {
    fontSize: kichThuoc.nho,
    color: mauSac.chuChinh,
    fontWeight: '600',
  },
});
