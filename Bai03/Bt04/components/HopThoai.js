import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { mau } from '../styles/BangMau';
import { NenHoaVan } from './HoaVan';

export default function HopThoai({
  hienThi,
  tieuDe,
  noiDung,
  laXoa = false,
  dong,
  xacNhan,
}) {
  return (
    <Modal
      visible={hienThi}
      transparent
      animationType="fade"
      onRequestClose={dong}
    >
      <View style={styles.nen}>
        <View style={styles.hop}>
          <NenHoaVan />

          <View style={styles.noiDung}>
            <Ionicons
              name={
                laXoa
                  ? 'alert-circle'
                  : 'checkmark-circle-outline'
              }
              size={54}
              color={laXoa ? mau.doXoa : mau.vangDong}
            />

            <Text style={styles.tieuDe}>
              {tieuDe}
            </Text>

            <Text style={styles.moTa}>
              {noiDung}
            </Text>

            <View style={styles.nhomNut}>
              {laXoa && (
                <TouchableOpacity
                  style={styles.nutHuy}
                  onPress={dong}
                >
                  <Text style={styles.chuHuy}>
                    Hủy
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[
                  styles.nutDong,
                  laXoa && styles.nutXoa,
                ]}
                onPress={xacNhan || dong}
              >
                <Text
                  style={[
                    styles.chuDong,
                    laXoa && { color: mau.trang },
                  ]}
                >
                  {laXoa ? 'Xóa hồ sơ' : 'Đồng ý'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  nen: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  hop: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: mau.giayKem,
    borderRadius: 18,
    overflow: 'hidden',
  },
  noiDung: {
    padding: 26,
    alignItems: 'center',
  },
  tieuDe: {
    fontSize: 22,
    fontWeight: 'bold',
    color: mau.chuChinh,
    marginTop: 12,
    textAlign: 'center',
  },
  moTa: {
    fontSize: 15,
    color: mau.chuPhu,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 9,
  },
  nhomNut: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
    alignSelf: 'stretch',
  },
  nutHuy: {
    flex: 1,
    borderWidth: 1,
    borderColor: mau.chuPhu,
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  chuHuy: {
    color: mau.chuChinh,
    fontWeight: '600',
  },
  nutDong: {
    flex: 1,
    backgroundColor: mau.vangSang,
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  nutXoa: {
    backgroundColor: mau.doXoa,
  },
  chuDong: {
    color: mau.navy,
    fontWeight: 'bold',
  },
});