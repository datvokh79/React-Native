import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MAU, BO_GOC, KHOANG_CACH } from '../styles/mauSac';

export default function CourseCard({ monHoc, index }) {
  const daHoanThanh = monHoc.trangThai === 'Hoàn thành';

  const mauTrangThai = daHoanThanh
    ? MAU.xanhReu
    : monHoc.tienDo === 0
      ? MAU.nauNhat
      : MAU.cam;

  return (
    <View style={styles.card}>
      <View style={styles.hangDau}>
        <View style={[styles.soThuTu, { backgroundColor: monHoc.mau }]}>
          <Text style={styles.soText}>
            {String(index + 1).padStart(2, '0')}
          </Text>
        </View>

        <View style={styles.thongTin}>
          <Text style={styles.tenMon}>{monHoc.ten}</Text>
          <Text style={styles.moTa}>{monHoc.moTa}</Text>
        </View>

        <View style={styles.tienDoText}>
          <Text style={styles.phanTram}>{monHoc.tienDo}%</Text>
        </View>
      </View>

      <View style={styles.hangCuoi}>
        <View style={styles.thanhNen}>
          <View
            style={[
              styles.thanhTienDo,
              {
                width: `${monHoc.tienDo}%`,
                backgroundColor: mauTrangThai,
              },
            ]}
          />
        </View>

        <Text style={[styles.trangThai, { color: mauTrangThai }]}>
          {monHoc.trangThai}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: MAU.giay,
    borderWidth: 1,
    borderColor: MAU.vien,
    borderRadius: BO_GOC.vua,
    padding: KHOANG_CACH.vua,
    marginBottom: KHOANG_CACH.vua,
  },

  hangDau: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  soThuTu: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  soText: {
    fontSize: 13,
    fontWeight: '800',
    color: MAU.nau,
  },

  thongTin: {
    flex: 1,
  },

  tenMon: {
    fontSize: 14,
    fontWeight: '700',
    color: MAU.nau,
    marginBottom: 5,
  },

  moTa: {
    fontSize: 11,
    color: MAU.nauNhat,
  },

  tienDoText: {
    marginLeft: 8,
  },

  phanTram: {
    fontSize: 13,
    fontWeight: '800',
    color: MAU.nau,
  },

  hangCuoi: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },

  thanhNen: {
    flex: 1,
    height: 5,
    backgroundColor: MAU.vien,
    borderRadius: 10,
    overflow: 'hidden',
    marginRight: 12,
  },

  thanhTienDo: {
    height: '100%',
    borderRadius: 10,
  },

  trangThai: {
    fontSize: 10,
    fontWeight: '700',
    minWidth: 78,
    textAlign: 'right',
  },
});