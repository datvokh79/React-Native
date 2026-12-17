import React from 'react';

import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

import { MAU } from '../styles/mauSac';

export default function NutQuayLai({ onPress }) {
  return (
    <TouchableOpacity
      style={styles.nut}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.chu}>
        ←  QUAY LẠI
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  nut: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: MAU.vien,
    borderRadius: 8,
    marginBottom: 20,
  },

  chu: {
    color: MAU.trang,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});