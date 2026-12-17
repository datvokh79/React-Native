
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { MAU } from '../styles/mauSac';

export default function DiaDiem({ item }) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: item.anh }} style={styles.anh} />

      <View style={styles.noiDung}>
        <Text style={styles.ten}>{item.ten}</Text>
        <Text style={styles.loai}>{item.loai}</Text>
        <View style={styles.viTri}>
          <Text style={styles.viTriChu}>⌖ {item.khuVuc}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 215,
    backgroundColor: MAU.trang,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 14,
    borderWidth: 1,
    borderColor: MAU.vien,
  },
  anh: {
    width: '100%',
    height: 125,
  },
  noiDung: {
    padding: 12,
  },
  ten: {
    color: MAU.chu,
    fontSize: 15,
    fontWeight: '800',
  },
  loai: {
    color: MAU.chuPhu,
    fontSize: 12,
    marginTop: 5,
  },
  viTri: {
    marginTop: 9,
  },
  viTriChu: {
    color: MAU.bien,
    fontSize: 11,
    fontWeight: '700',
  },
});
