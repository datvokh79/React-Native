
import React from 'react';
import { View, Text, ImageBackground, StyleSheet } from 'react-native';
import { MAU } from '../styles/mauSac';

export default function AnhNoiBat() {
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000'
      }}
      style={styles.banner}
      imageStyle={styles.anh}
    >
      <View style={styles.lopPhu}>
        <View style={styles.nhan}>
          <Text style={styles.nhanChu}>ĐIỂM ĐẾN HÔM NAY</Text>
        </View>

        <Text style={styles.tieuDe}>Chạm vào{'\n'}mùa biển xanh</Text>
        <Text style={styles.moTa}>
          Nha Trang đang chờ bạn khám phá!
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 220,
    marginHorizontal: 20,
    marginTop: 22,
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  anh: {
    borderRadius: 20,
  },
  lopPhu: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
    backgroundColor: 'rgba(0, 45, 70, 0.35)',
  },
  nhan: {
    backgroundColor: MAU.vang,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 5,
    marginBottom: 12,
  },
  nhanChu: {
    color: MAU.chu,
    fontSize: 10,
    fontWeight: '900',
  },
  tieuDe: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
    lineHeight: 35,
  },
  moTa: {
    color: '#FFFFFF',
    fontSize: 13,
    marginTop: 7,
  },
});
