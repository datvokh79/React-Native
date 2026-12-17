
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MAU } from '../styles/mauSac';

const DANH_MUC = [
  { ten: 'Bãi biển', bieuTuong: '🌊' },
  { ten: 'Ẩm thực', bieuTuong: '🍜' },
  { ten: 'Cà phê', bieuTuong: '☕' },
  { ten: 'Check-in', bieuTuong: '📸' },
];

export default function DanhMuc() {
  return (
    <View style={styles.container}>
      {DANH_MUC.map((item, index) => (
        <Pressable key={index} style={styles.item}>
          <View style={[
            styles.iconBox,
            index === 0 && styles.iconBien,
            index === 1 && styles.iconDo,
            index === 2 && styles.iconVang,
          ]}>
            <Text style={styles.icon}>{item.bieuTuong}</Text>
          </View>
          <Text style={styles.ten}>{item.ten}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 18,
  },
  item: {
    alignItems: 'center',
    width: '23%',
  },
  iconBox: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: MAU.bienNhat,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBien: {
    backgroundColor: MAU.bienNhat,
  },
  iconDo: {
    backgroundColor: MAU.doNhat,
  },
  iconVang: {
    backgroundColor: MAU.vangNhat,
  },
  icon: {
    fontSize: 24,
  },
  ten: {
    color: MAU.chu,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 8,
  },
});
