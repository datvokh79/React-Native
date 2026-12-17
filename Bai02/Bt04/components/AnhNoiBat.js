import React from 'react';

import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { MAU } from '../styles/mauSac';
import { ANH_CAU_CHUYEN } from '../data/cauChuyen';

export default function AnhNoiBat({ item, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.khung}
    >
      <ImageBackground
        source={ANH_CAU_CHUYEN[item.tenAnh]}
        style={styles.anh}
        imageStyle={styles.boGoc}
      >
        <View style={styles.lopPhu}>
          <Text style={styles.nhan}>
            FEATURED STORY
          </Text>

          <View>
            <Text style={styles.danhMuc}>
              {item.danhMuc}
            </Text>

            <Text style={styles.tieuDe}>
              {item.tieuDe}
            </Text>

            <Text style={styles.phuDe}>
              {item.phuDe}
            </Text>

            <Text style={styles.moTa}>
              {item.moTa}
            </Text>

            <Text style={styles.xemThem}>
              KHÁM PHÁ CÂU CHUYỆN ↗
            </Text>
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  khung: {
    marginTop: 25,
    height: 390,
  },

  anh: {
    flex: 1,
    justifyContent: 'space-between',
  },

  boGoc: {
    borderRadius: 16,
  },

  lopPhu: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.40)',
    borderRadius: 16,
  },

  nhan: {
    color: MAU.vang,
    fontSize: 10,
    letterSpacing: 3,
    fontWeight: 'bold',
  },

  danhMuc: {
    color: MAU.vang,
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 8,
  },

  tieuDe: {
    color: MAU.trang,
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 1,
  },

  phuDe: {
    color: MAU.trang,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 6,
  },

  moTa: {
    color: MAU.trang,
    fontSize: 12,
    marginTop: 8,
    lineHeight: 19,
  },

  xemThem: {
    color: MAU.cam,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 18,
  },
});