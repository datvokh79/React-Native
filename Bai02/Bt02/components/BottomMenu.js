import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MAU, BO_GOC } from '../styles/mauSac';

const danhSachMenu = [
  { id: 'home', ten: 'Tổng quan', icon: '⌂' },
  { id: 'course', ten: 'Môn học', icon: '▤' },
  { id: 'calendar', ten: 'Lịch học', icon: '▦' },
  { id: 'profile', ten: 'Cá nhân', icon: '♙' },
];

export default function BottomMenu({ dangChon, onChon }) {
  return (
    <View style={styles.container}>
      {danhSachMenu.map((item) => {
        const duocChon = dangChon === item.id;

        return (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => onChon(item.id)}
          >
            <Text style={[
              styles.icon,
              duocChon && styles.iconActive,
            ]}>
              {item.icon}
            </Text>

            <Text style={[
              styles.label,
              duocChon && styles.labelActive,
            ]}>
              {item.ten}
            </Text>

            {duocChon && <View style={styles.dauChon} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: MAU.giay,
    borderTopWidth: 1,
    borderTopColor: MAU.vien,
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 8,
  },

  menuItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  icon: {
    fontSize: 21,
    color: MAU.nauNhat,
    marginBottom: 5,
  },

  iconActive: {
    color: MAU.cam,
  },

  label: {
    fontSize: 10,
    color: MAU.nauNhat,
    fontWeight: '500',
  },

  labelActive: {
    color: MAU.cam,
    fontWeight: '800',
  },

  dauChon: {
    position: 'absolute',
    top: -10,
    width: 22,
    height: 3,
    borderRadius: BO_GOC.tron,
    backgroundColor: MAU.cam,
  },
});