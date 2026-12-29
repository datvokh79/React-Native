
import React from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import {
  mauSac,
  kichThuoc,
  khoangCach,
  boGoc,
} from '../utils/mauSac';

import { danhMuc } from '../utils/danhMuc';

export default function ChonDanhMuc({
  danhMucDangChon,
  onChonDanhMuc,
}) {
  const danhSach = [
    { id: 'all', name: 'Tất cả' },
    ...danhMuc,
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.noiDung}
      >
        {danhSach.map((item) => {
          const dangChon = danhMucDangChon === item.id;

          return (
            <Pressable
              key={item.id}
              onPress={() => onChonDanhMuc(item.id)}
              style={[
                styles.nhan,
                dangChon && styles.nhanDangChon,
              ]}
            >
              <Text
                style={[
                  styles.chu,
                  dangChon && styles.chuDangChon,
                ]}
              >
                {item.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: khoangCach.vua,
  },

  noiDung: {
    paddingHorizontal: khoangCach.lon,
    gap: khoangCach.nho,
  },

  nhan: {
    paddingHorizontal: khoangCach.lon,
    paddingVertical: khoangCach.nho,
    borderRadius: boGoc.tron,
    borderWidth: 1,
    borderColor: mauSac.duongVien,
    backgroundColor: mauSac.the,
  },

  nhanDangChon: {
    backgroundColor: mauSac.chuChinh,
    borderColor: mauSac.chuChinh,
  },

  chu: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.nho,
    fontWeight: '600',
  },

  chuDangChon: {
    color: mauSac.the,
  },
});
