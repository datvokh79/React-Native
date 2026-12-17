import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MAU, KHOANG_CACH } from '../styles/mauSac';

export default function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <View>
          <Text style={styles.nhan}>KHÔNG GIAN HỌC TẬP</Text>
          <Text style={styles.tieuDe}>Xin chào, Đạt!</Text>
        </View>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>Đ</Text>
        </View>
      </View>

      <View style={styles.profile}>
        <View style={styles.profileIcon}>
          <Text style={styles.iconText}>✦</Text>
        </View>

        <View style={styles.profileInfo}>
          <Text style={styles.ten}>Võ Tiến Đạt</Text>
          <Text style={styles.lop}>SINH VIÊN · CĐ-CNTT18B</Text>
        </View>

        <Text style={styles.namHoc}>2026</Text>
      </View>

      <View style={styles.divider} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: KHOANG_CACH.lon,
  },

  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: KHOANG_CACH.lon,
  },

  nhan: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: MAU.nauNhat,
    marginBottom: 8,
  },

  tieuDe: {
    fontSize: 30,
    fontWeight: '800',
    color: MAU.nau,
    letterSpacing: -1,
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: MAU.camNhat,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: MAU.vien,
  },

  avatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: MAU.cam,
  },

  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: MAU.giay,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: MAU.vien,
    padding: 14,
  },

  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: MAU.xanhNhat,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  iconText: {
    fontSize: 20,
    color: MAU.xanhReu,
  },

  profileInfo: {
    flex: 1,
  },

  ten: {
    fontSize: 14,
    fontWeight: '700',
    color: MAU.nau,
    marginBottom: 4,
  },

  lop: {
    fontSize: 10,
    letterSpacing: 0.7,
    color: MAU.nauNhat,
  },

  namHoc: {
    fontSize: 11,
    fontWeight: '700',
    color: MAU.cam,
  },

  divider: {
    height: 1,
    backgroundColor: MAU.vien,
    marginTop: KHOANG_CACH.lon,
  },
});