
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MAU } from '../styles/mauSac';

const MUC = [
  { id: 'home', ten: 'Trang chủ', icon: '⌂' },
  { id: 'favorite', ten: 'Yêu thích', icon: '♡' },
  { id: 'map', ten: 'Bản đồ', icon: '⌖' },
  { id: 'profile', ten: 'Cá nhân', icon: '♙' },
];

export default function ThanhDieuHuong({ dangChon, onChon }) {
  return (
    <View style={styles.container}>
      {MUC.map((item) => {
        const active = dangChon === item.id;

        return (
          <Pressable
            key={item.id}
            style={styles.muc}
            onPress={() => onChon(item.id)}
          >
            <Text style={[
              styles.icon,
              active && styles.iconActive
            ]}>
              {item.icon}
            </Text>

            <Text style={[
              styles.ten,
              active && styles.tenActive
            ]}>
              {item.ten}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 68,
    flexDirection: 'row',
    backgroundColor: MAU.trang,
    borderTopWidth: 1,
    borderTopColor: MAU.vien,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 5,
  },
  muc: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 23,
    color: MAU.chuPhu,
  },
  iconActive: {
    color: MAU.do,
  },
  ten: {
    fontSize: 10,
    color: MAU.chuPhu,
    marginTop: 3,
  },
  tenActive: {
    color: MAU.bien,
    fontWeight: '900',
  },
});
