import React, { useState } from 'react';
import {
  StatusBar,
  Text,
  StyleSheet,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { useHanhTrinh } from './hooks/useHanhTrinh';
import ChaoMung from './screens/ChaoMung';
import TrangBanDo from './screens/TrangBanDo';
import LichSu from './screens/LichSu';
import ChiTiet from './screens/ChiTiet';
import CaNhan from './screens/CaNhan';
import ThanhDieuHuong from './components/ThanhDieuHuong';
import { mau } from './utils/mauSac';

export default function App() {
  const gps = useHanhTrinh();

  const [page, setPage] = useState('chaoMung');
  const [selected, setSelected] = useState(null);

  // Chuyển trang và đóng chi tiết đang xem
  const go = (next) => {
    setSelected(null);
    setPage(next);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={styles.container}
        edges={['top', 'bottom']}
      >
        <StatusBar
          barStyle="dark-content"
          backgroundColor={mau.nen}
        />

        {!gps.sanSang ? (
          <Text>Đang tải dữ liệu...</Text>
        ) : page === 'chaoMung' ? (
          <ChaoMung onStart={() => go('banDo')} />
        ) : (
          <>
            {selected ? (
              <ChiTiet
                trip={selected}
                onBack={() => setSelected(null)}
                onDelete={async () => {
                  await gps.xoa(selected.id);
                  setSelected(null);
                }}
              />
            ) : page === 'banDo' ? (
              <TrangBanDo gps={gps} />
            ) : page === 'lichSu' ? (
              <LichSu
                trips={gps.lichSu}
                onSelect={setSelected}
              />
            ) : (
              <CaNhan trips={gps.lichSu} />
            )}

            {!selected && (
              <ThanhDieuHuong
                page={page}
                setPage={go}
              />
            )}
          </>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mau.nen,
  },
});