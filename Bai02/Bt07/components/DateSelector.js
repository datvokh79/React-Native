import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function DateSelector({ ngayChon, onChonNgay }) {
  const cacNgay = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + index);

    return date;
  });

  const thuTrongTuan = [
    'CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7',
  ];

  return (
    <View style={styles.container}>
      {cacNgay.map((date) => {
        const giaTri = [
          date.getFullYear(),
          String(date.getMonth() + 1).padStart(2, '0'),
          String(date.getDate()).padStart(2, '0'),
        ].join('-');

        const selected = ngayChon === giaTri;

        return (
          <Pressable
            key={giaTri}
            onPress={() => onChonNgay(giaTri)}
            style={[
              styles.dateItem,
              selected && styles.selected,
            ]}
          >
            <Text style={[
              styles.dayName,
              selected && styles.selectedText,
            ]}>
              {thuTrongTuan[date.getDay()]}
            </Text>

            <Text style={[
              styles.dayNumber,
              selected && styles.selectedText,
            ]}>
              {date.getDate()}
            </Text>

            <View style={[
              styles.dot,
              selected && styles.selectedDot,
            ]} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  dateItem: {
    width: '13%',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },

  selected: {
    backgroundColor: colors.ocean,
    borderColor: colors.ocean,
  },

  dayName: {
    color: colors.textLight,
    fontSize: 11,
    fontWeight: '600',
  },

  dayNumber: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
    marginTop: 7,
  },

  selectedText: {
    color: colors.white,
  },

  dot: {
    width: 4,
    height: 4,
    borderRadius: 5,
    backgroundColor: colors.turquoise,
    marginTop: 6,
  },

  selectedDot: {
    backgroundColor: colors.sunshine,
  },
});