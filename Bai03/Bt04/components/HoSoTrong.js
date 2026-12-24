import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { mau } from '../styles/BangMau';
import { NenHoaVan } from './HoaVan';

export default function HoSoTrong({
  taoHoSo,
  quayVe,
}) {
  return (
    <View style={styles.manHinh}>
      <NenHoaVan bia />

      <View style={styles.noiDung}>
        <Ionicons
          name="id-card-outline"
          size={84}
          color={mau.vangSang}
        />

        <Text style={styles.tieuDe}>
          Chưa có hồ sơ
        </Text>

        <Text style={styles.moTa}>
          Hãy tạo hồ sơ sinh viên để bắt đầu sử dụng
          hộ chiếu cá nhân.
        </Text>

        <TouchableOpacity
          style={styles.nut}
          onPress={taoHoSo}
        >
          <Ionicons
            name="add-circle-outline"
            size={22}
            color={mau.navy}
          />

          <Text style={styles.chuNut}>
            Tạo hồ sơ
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quayVe}
          onPress={quayVe}
        >
          <Text style={styles.chuQuayVe}>
            Quay về bìa
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  manHinh: {
    flex: 1,
    backgroundColor: mau.navy,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  noiDung: {
    padding: 32,
    alignItems: 'center',
  },
  tieuDe: {
    color: mau.trang,
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 22,
  },
  moTa: {
    color: '#C5D0DD',
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 10,
  },
  nut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: mau.vangSang,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 30,
    marginTop: 25,
  },
  chuNut: {
    color: mau.navy,
    fontWeight: 'bold',
    fontSize: 16,
  },
  quayVe: {
    padding: 14,
  },
  chuQuayVe: {
    color: mau.vangDong,
  },
});