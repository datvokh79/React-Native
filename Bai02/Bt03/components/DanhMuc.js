import React from 'react';
import {
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { MAU } from '../styles/mauSac';

const danhSachDanhMuc = [
  'Tất cả',
  'Máy ảnh',
  'Ống kính',
  'Ánh sáng',
  'Phụ kiện',
];

export default function DanhMuc({ dangChon, onChon }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.danhSach}
    >
      {danhSachDanhMuc.map((muc) => {
        const duocChon = dangChon === muc;

        return (
          <TouchableOpacity
            key={muc}
            style={[
              styles.nut,
              duocChon && styles.nutDuocChon,
            ]}
            onPress={() => onChon(muc)}
            activeOpacity={0.75}
          >
            <Text
              style={[
                styles.chu,
                duocChon && styles.chuDuocChon,
              ]}
            >
              {muc}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  danhSach: {
    paddingHorizontal: 18,
    paddingVertical: 5,
    gap: 9,
  },

  nut: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 30,
    backgroundColor: MAU.the,
    borderWidth: 1,
    borderColor: MAU.vien,
  },

  nutDuocChon: {
    backgroundColor: MAU.vang,
    borderColor: MAU.vang,
  },

  chu: {
    color: MAU.chuPhu,
    fontSize: 11,
    fontWeight: '700',
  },

  chuDuocChon: {
    color: MAU.nen,
  },
});