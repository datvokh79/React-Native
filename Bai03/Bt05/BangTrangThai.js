import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { mau } from './GiaoDien';

function OThongTin({ nhan, giaTri, chiTiet, mauSac }) {
  return (
    <View style={styles.o}>
      <View style={styles.dauO}>
        <View style={[
          styles.dauCham,
          { backgroundColor: mauSac },
        ]} />

        <Text style={styles.nhan}>{nhan}</Text>
      </View>

      <Text style={[styles.giaTri, { color: mauSac }]}>
        {giaTri}
      </Text>

      <Text style={styles.chiTiet}>{chiTiet}</Text>
    </View>
  );
}

export default function BangTrangThai({
  online,
  loaiMang,
  trangThaiApp,
}) {
  const tenMang = {
    wifi: 'Wi-Fi',
    cellular: 'Di động',
    ethernet: 'Ethernet',
    none: 'Không có',
    unknown: 'Chưa xác định',
  };

  const tenApp = {
    active: 'Đang hoạt động',
    background: 'Chạy nền',
    inactive: 'Tạm ngưng',
  };

  return (
    <View style={styles.hang}>
      <OThongTin
        nhan="KẾT NỐI"
        giaTri={online ? 'Trực tuyến' : 'Ngoại tuyến'}
        chiTiet={tenMang[loaiMang] || loaiMang}
        mauSac={online ? mau.xanh : mau.do}
      />

      <OThongTin
        nhan="ỨNG DỤNG"
        giaTri={tenApp[trangThaiApp] || 'Chưa xác định'}
        chiTiet="Trạng thái hiện tại"
        mauSac={mau.cyan}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  hang: {
    flexDirection: 'row',
    gap: 10,
  },
  o: {
    flex: 1,
    backgroundColor: mau.bang,
    borderColor: mau.vien,
    borderWidth: 1,
    borderTopWidth: 2,
    borderRadius: 10,
    padding: 14,
    gap: 8,
  },
  dauO: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  dauCham: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  nhan: {
    color: mau.chuPhu,
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: '600',
  },
  giaTri: {
    fontSize: 17,
    fontWeight: '700',
  },
  chiTiet: {
    color: mau.chuPhu,
    fontSize: 12,
  },
});