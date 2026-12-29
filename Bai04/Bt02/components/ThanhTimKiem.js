
import React from 'react';
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import {
  mauSac,
  kichThuoc,
  khoangCach,
  boGoc,
} from '../utils/mauSac';

export default function ThanhTimKiem({
  tuKhoa,
  onThayDoi,
}) {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name="magnify"
        size={22}
        color={mauSac.chuPhu}
      />

      <TextInput
        style={styles.oNhap}
        value={tuKhoa}
        onChangeText={onThayDoi}
        placeholder="Tìm trong sổ tay..."
        placeholderTextColor={mauSac.chuPhu}
        returnKeyType="search"
        autoCorrect={false}
      />

      {tuKhoa.length > 0 && (
        <Pressable
          onPress={() => onThayDoi('')}
          hitSlop={10}
        >
          <MaterialCommunityIcons
            name="close-circle"
            size={19}
            color={mauSac.chuPhu}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: mauSac.nenNhap,
    borderRadius: boGoc.vua,
    paddingHorizontal: khoangCach.vua,
    height: 50,
    marginHorizontal: khoangCach.lon,
    marginVertical: khoangCach.vua,
    gap: khoangCach.nho,
  },

  oNhap: {
    flex: 1,
    color: mauSac.chuChinh,
    fontSize: kichThuoc.binhThuong,
    paddingVertical: 0,
  },
});
