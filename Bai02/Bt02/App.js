import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

import TrangChu from './screens/TrangChu';
import MonHoc from './screens/MonHoc';
import LichHoc from './screens/LichHoc';
import CaNhan from './screens/CaNhan';

import BottomMenu from './components/BottomMenu';
import { MAU } from './styles/mauSac';

export default function App() {
  const [tabHienTai, setTabHienTai] = useState('home');

  const hienThiManHinh = () => {
    switch (tabHienTai) {
      case 'home':
        return <TrangChu />;

      case 'course':
        return <MonHoc />;

      case 'calendar':
        return <LichHoc />;

      case 'profile':
        return <CaNhan />;

      default:
        return <TrangChu />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.noiDung}>
        {hienThiManHinh()}
      </View>

      <BottomMenu
        dangChon={tabHienTai}
        onChon={setTabHienTai}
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