import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { MAU } from '../styles/mauSac';
import { ANH_CAU_CHUYEN } from '../data/cauChuyen';

export default function TheCauChuyen({ item, onPress }) {
  return (
    <TouchableOpacity
      style={styles.the}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Image
        source={ANH_CAU_CHUYEN[item.tenAnh]}
        style={styles.anh}
      />

      <View style={styles.thongTin}>
        <Text style={styles.danhMuc}>
          {item.danhMuc}
        </Text>

        <Text style={styles.tieuDe}>
          {item.tieuDe}
        </Text>

        <Text style={styles.phuDe}>
          {item.phuDe}
        </Text>

        <Text
          style={styles.moTa}
          numberOfLines={2}
        >
          {item.moTa}
        </Text>
      </View>

      <Text style={styles.muiTen}>
        ↗
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  the: {
    flexDirection: 'row',
    backgroundColor: MAU.nenPhu,
    borderRadius: 12,
    marginBottom: 14,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: MAU.vien,
  },

  anh: {
    width: 105,
    height: 115,
    borderRadius: 8,
  },

  thongTin: {
    flex: 1,
    marginLeft: 13,
  },

  danhMuc: {
    color: MAU.cam,
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: 'bold',
  },

  tieuDe: {
    color: MAU.trang,
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 7,
  },

  phuDe: {
    color: MAU.vang,
    fontSize: 11,
    marginTop: 4,
  },

  moTa: {
    color: MAU.chuPhu,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
  },

  muiTen: {
    color: MAU.cam,
    fontSize: 20,
    marginHorizontal: 5,
  },
});