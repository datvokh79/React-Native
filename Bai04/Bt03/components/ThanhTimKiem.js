
import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import mauSac from '../utils/mauSac';

export default function ThanhTimKiem({
  value,
  onChangeText,
  placeholder = 'Tìm kiếm...',
}) {
  return (
    <View style={styles.khung}>
      <MaterialCommunityIcons
        name="magnify"
        size={22}
        color={mauSac.chuPhu}
      />

      <TextInput
        style={styles.oNhap}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={mauSac.chuPhu}
        autoCapitalize="none"
        returnKeyType="search"
      />

      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText('')}>
          <MaterialCommunityIcons
            name="close-circle"
            size={19}
            color={mauSac.chuPhu}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  khung: {
    height: 49,
    backgroundColor: mauSac.trang,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: mauSac.vien,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  oNhap: {
    flex: 1,
    fontSize: 12,
    color: mauSac.chuChinh,
  },
});
