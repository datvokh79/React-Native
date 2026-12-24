import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { mau } from './GiaoDien';

export default function NhatKy({ suKien }) {
  return (
    <View style={styles.khung}>
      <View style={styles.tieuDe}>
        <Text style={styles.ten}>NHẬT KÝ HỆ THỐNG</Text>
        <Text style={styles.dem}>{suKien.length}/5</Text>
      </View>

      {suKien.map((muc, i) => (
        <View key={muc.id} style={styles.dong}>
          <View style={styles.truc}>
            <View style={[
              styles.diem,
              { backgroundColor: muc.mau },
            ]} />

            {i < suKien.length - 1 && (
              <View style={styles.duong} />
            )}
          </View>

          <View style={styles.noiDung}>
            <Text style={styles.moTa}>{muc.noiDung}</Text>
            <Text style={styles.thoiGian}>{muc.gio}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  khung: {
    backgroundColor: mau.bang,
    borderWidth: 1,
    borderColor: mau.vien,
    borderRadius: 14,
    padding: 16,
  },
  tieuDe: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: mau.vien,
    marginBottom: 16,
  },
  ten: {
    color: mau.cyan,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  dem: {
    color: mau.chuPhu,
    fontSize: 12,
  },
  dong: {
    flexDirection: 'row',
    gap: 12,
  },
  truc: {
    alignItems: 'center',
    width: 12,
  },
  diem: {
    width: 9,
    height: 9,
    borderRadius: 5,
    marginTop: 4,
  },
  duong: {
    width: 1,
    flex: 1,
    backgroundColor: mau.vien,
  },
  noiDung: {
    flex: 1,
    paddingBottom: 14,
    gap: 4,
  },
  moTa: {
    color: mau.chu,
    fontSize: 14,
  },
  thoiGian: {
    color: mau.chuPhu,
    fontSize: 11,
    fontVariant: ['tabular-nums'],
  },
});