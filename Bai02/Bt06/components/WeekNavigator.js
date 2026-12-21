import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

const danhSachNgay = [
  { id: 1, ten: 'Thứ 2', vietTat: 'T2' },
  { id: 2, ten: 'Thứ 3', vietTat: 'T3' },
  { id: 3, ten: 'Thứ 4', vietTat: 'T4' },
  { id: 4, ten: 'Thứ 5', vietTat: 'T5' },
  { id: 5, ten: 'Thứ 6', vietTat: 'T6' },
  { id: 6, ten: 'Thứ 7', vietTat: 'T7' },
  { id: 7, ten: 'Chủ nhật', vietTat: 'CN' },
];

export default function WeekNavigator({
  ngayDangChon,
  onChonNgay,
  lichHoc,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.title}>THỜI KHÓA BIỂU</Text>
        <Text style={styles.subtitle}>Chọn ngày học</Text>
      </View>

      <View style={styles.weekRow}>
        {danhSachNgay.map((ngay) => {
          const dangChon = ngayDangChon === ngay.id;

          const coLich = lichHoc.some(
            (item) => item.ngay === ngay.id
          );

          return (
            <TouchableOpacity
              key={ngay.id}
              activeOpacity={0.75}
              style={[
                styles.dayItem,
                dangChon && styles.daySelected,
              ]}
              onPress={() => onChonNgay(ngay.id)}
            >
              <Text
                style={[
                  styles.dayText,
                  dangChon && styles.dayTextSelected,
                ]}
              >
                {ngay.vietTat}
              </Text>

              <View
                style={[
                  styles.dot,
                  coLich && styles.dotActive,
                  dangChon && styles.dotSelected,
                ]}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 25,
  },

  heading: {
    marginBottom: 15,
  },

  title: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  subtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },

  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  dayItem: {
    width: 42,
    height: 55,
    borderRadius: 14,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },

  daySelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  dayText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '800',
  },

  dayTextSelected: {
    color: colors.textLight,
  },

  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'transparent',
    marginTop: 5,
  },

  dotActive: {
    backgroundColor: colors.secondary,
  },

  dotSelected: {
    backgroundColor: colors.textLight,
  },
});