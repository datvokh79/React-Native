
import React, { useState } from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';

import TrangChu from './screens/TrangChu';
import YeuThich from './screens/YeuThich';
import BanDo from './screens/BanDo';
import CaNhan from './screens/CaNhan';

import ThanhDieuHuong from './components/ThanhDieuHuong';
import { MAU } from './styles/mauSac';

export default function App() {
  const [manHinh, setManHinh] = useState('home');

  function hienThiManHinh() {
    switch (manHinh) {
      case 'favorite':
        return <YeuThich />;

      case 'map':
        return <BanDo />;

      case 'profile':
        return <CaNhan />;

      default:
        return <TrangChu />;
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={MAU.nen}
      />

      <View style={styles.noiDung}>
        {hienThiManHinh()}
      </View>

      <ThanhDieuHuong
        dangChon={manHinh}
        onChon={setManHinh}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MAU.nen,
  },
  noiDung: {
    flex: 1,
  },
});
