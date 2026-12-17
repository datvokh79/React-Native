import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MAU, BO_GOC } from '../styles/mauSac';

export default function StatCard({ soLuong, tieuDe, mauNen, mauSo }) {
  return (
    <View style={[styles.card, { backgroundColor: mauNen }]}>
      <Text style={[styles.soLuong, { color: mauSo }]}>
        {String(soLuong).padStart(2, '0')}
      </Text>

      <Text style={styles.tieuDe}>{tieuDe}</Text>

      <View style={styles.dauCham} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 112,
    padding: 14,
    borderRadius: BO_GOC.vua,
    borderWidth: 1,
    borderColor: MAU.vien,
    justifyContent: 'space-between',
    marginRight: 8,
  },

  soLuong: {
    fontSize: 30,
    fontWeight: '800',
  },

  tieuDe: {
    fontSize: 11,
    fontWeight: '600',
    color: MAU.nau,
  },

  dauCham: {
    width: 20,
    height: 3,
    backgroundColor: MAU.cam,
    borderRadius: 5,
    marginTop: 8,
  },
});