import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import NutBam from '../components/NutBam';
import { mau } from '../utils/mauSac';

export default function ChaoMung({ onStart }) {
  return (
    <LinearGradient
      colors={['#5359F1', '#D4AEF5', '#F5F1FC']}
      style={styles.container}
    >
      {/* Logo và tên ứng dụng */}
      <View style={styles.thuongHieu}>
        <Text style={styles.bieuTuong}>📍</Text>

        <Text style={styles.tenUngDung}>
          CoastTrack
        </Text>

        <Text style={styles.khauHieu}>
          Ghi lại hành trình, khám phá nhiều hơn
        </Text>
      </View>

      {/* Minh họa biển Nha Trang */}
      <Image
        source={require('../assets/bien_nha_trang.png')}
        resizeMode="cover"
        style={styles.anhMinhHoa}
      />

      {/* Nút chuyển sang ứng dụng */}
      <NutBam
        text="Bắt đầu ngay"
        icon="arrow-forward"
        onPress={onStart}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    justifyContent: 'space-around',
  },

  thuongHieu: {
    alignItems: 'center',
    gap: 8,
  },

  bieuTuong: {
    fontSize: 42,
  },

  tenUngDung: {
    fontSize: 36,
    fontWeight: '900',
    fontStyle: 'italic',
    color: mau.chu,
  },

  khauHieu: {
    fontSize: 16,
    color: mau.chu,
    textAlign: 'center',
  },

  anhMinhHoa: {
    width: '100%',
    flex: 1,
    maxHeight: 420,
    borderRadius: 26,
    marginVertical: 20,
  },
});