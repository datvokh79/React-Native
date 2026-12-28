import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { mau } from '../utils/mauSac';

const danhSachTab = [
  {
    icon: 'map',
    label: 'Bản đồ',
    id: 'banDo',
  },
  {
    icon: 'time',
    label: 'Lịch sử',
    id: 'lichSu',
  },
  {
    icon: 'person',
    label: 'Cá nhân',
    id: 'caNhan',
  },
];

export default function ThanhDieuHuong({
  page,
  setPage,
}) {
  return (
    <View style={styles.thanhDieuHuong}>
      {danhSachTab.map(({ icon, label, id }) => {
        const dangChon = page === id;
        const mauIcon = dangChon ? mau.tim : mau.phu;

        return (
          <Pressable
            key={id}
            onPress={() => setPage(id)}
            style={styles.tab}
          >
            <Ionicons
              name={dangChon ? icon : `${icon}-outline`}
              size={23}
              color={mauIcon}
            />

            <Text
              style={[
                styles.tenTab,
                { color: mauIcon },
              ]}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  thanhDieuHuong: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: mau.vien,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },

  tenTab: {
    fontSize: 12,
    fontWeight: '600',
  },
});