import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

const tenNgay = [
  'Thứ 2',
  'Thứ 3',
  'Thứ 4',
  'Thứ 5',
  'Thứ 6',
  'Thứ 7',
  'Chủ nhật',
];

export default function DailyOverview({
  ngayDangChon,
  danhSachLich,
}) {
  const soBuoiHoc = danhSachLich.length;

  const tongPhutHoc = danhSachLich.reduce((tong, lich) => {
    const [gioBD, phutBD] = lich.batDau.split(':').map(Number);
    const [gioKT, phutKT] = lich.ketThuc.split(':').map(Number);

    return tong + (gioKT * 60 + phutKT) - (gioBD * 60 + phutBD);
  }, 0);

  const gioHoc = Math.floor(tongPhutHoc / 60);
  const phutHoc = tongPhutHoc % 60;

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <View>
          <Text style={styles.label}>TỔNG QUAN TRONG NGÀY</Text>
          <Text style={styles.day}>
            {tenNgay[ngayDangChon - 1]}
          </Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>WEEKLY PLAN</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{soBuoiHoc}</Text>
          <Text style={styles.statLabel}>Môn học</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {gioHoc}h {phutHoc > 0 ? `${phutHoc}p` : ''}
          </Text>
          <Text style={styles.statLabel}>Thời lượng học</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 22,
    padding: 18,
    backgroundColor: colors.header,
    borderRadius: 20,
  },

  heading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  label: {
    color: '#AFC3E2',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },

  day: {
    color: colors.textLight,
    fontSize: 20,
    fontWeight: '900',
    marginTop: 5,
  },

  badge: {
    backgroundColor: '#29436B',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },

  badgeText: {
    color: colors.secondary,
    fontSize: 9,
    fontWeight: '800',
  },

  statsRow: {
    flexDirection: 'row',
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#355071',
  },

  statCard: {
    flex: 1,
  },

  statNumber: {
    color: colors.textLight,
    fontSize: 25,
    fontWeight: '900',
  },

  statLabel: {
    color: '#AFC3E2',
    fontSize: 11,
    marginTop: 5,
  },

  divider: {
    width: 1,
    backgroundColor: '#355071',
    marginHorizontal: 15,
  },
});