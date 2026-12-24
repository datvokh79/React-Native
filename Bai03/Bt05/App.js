import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StatusBar,
  AppState,
  StyleSheet,
  Pressable,
} from 'react-native';

import NetInfo from '@react-native-community/netinfo';

import LoPhanUng from './LoPhanUng';
import BangTrangThai from './BangTrangThai';
import NhatKy from './NhatKy';
import { mau } from './GiaoDien';

export default function App() {
  const [mangThat, setMangThat] = useState(false);
  const [giaLap, setGiaLap] = useState(null);
  const [daKiemTra, setDaKiemTra] = useState(false);
  const [loaiMang, setLoaiMang] = useState('unknown');

  const [trangThaiApp, setTrangThaiApp] = useState(
    AppState.currentState || 'active'
  );

  const [suKien, setSuKien] = useState([]);

  const mangTruoc = useRef(null);
  const appTruoc = useRef(AppState.currentState);
  const maSuKien = useRef(0);

  // Ưu tiên trạng thái mô phỏng nếu đang bật
  const online = giaLap ?? mangThat;

  // Thêm sự kiện và chỉ giữ 5 sự kiện mới nhất
  const themSuKien = (noiDung, mauSac) => {
    const muc = {
      id: ++maSuKien.current,
      noiDung,
      mau: mauSac,
      gio: new Date().toLocaleTimeString('vi-VN'),
    };

    setSuKien((cu) => [muc, ...cu].slice(0, 5));
  };

  // Điều khiển khi người dùng chạm vào lò phản ứng
  const dieuKhienLoi = () => {
    if (!daKiemTra) return;

    const trangThaiMoi = !online;

    setGiaLap(trangThaiMoi);

    themSuKien(
      trangThaiMoi
        ? 'Khôi phục kết nối (mô phỏng)'
        : 'Ngắt kết nối (mô phỏng)',
      trangThaiMoi ? mau.xanh : mau.do
    );
  };

  // Trở về chế độ theo dõi mạng thật
  const troVeMangThat = () => {
    setGiaLap(null);

    themSuKien(
      'Khôi phục chế độ giám sát mạng thật',
      mau.cyan
    );
  };

  useEffect(() => {
    themSuKien('Khởi động hệ thống ARC CORE', mau.cyan);

    // Theo dõi kết nối mạng thực tế
    const huyTheoDoiMang = NetInfo.addEventListener((state) => {
      const coMang =
        state.isConnected === true &&
        state.isInternetReachable !== false;

      setMangThat(coMang);
      setDaKiemTra(true);
      setLoaiMang(state.type);

      const maTrangThai = `${coMang}-${state.type}`;

      if (mangTruoc.current !== maTrangThai) {
        themSuKien(
          coMang
            ? `Kết nối mạng: ${state.type}`
            : 'Mất kết nối mạng',
          coMang ? mau.xanh : mau.do
        );

        mangTruoc.current = maTrangThai;
      }
    });

    // Theo dõi trạng thái hoạt động của ứng dụng
    const theoDoiApp = AppState.addEventListener(
      'change',
      (nextState) => {
        if (appTruoc.current === nextState) return;

        setTrangThaiApp(nextState);

        if (nextState === 'background') {
          themSuKien(
            'Ứng dụng chuyển vào nền',
            mau.do
          );
        } else if (nextState === 'active') {
          themSuKien(
            'Ứng dụng trở lại hoạt động',
            mau.cyan
          );
        } else {
          themSuKien(
            'Ứng dụng tạm ngưng',
            mau.chuPhu
          );
        }

        appTruoc.current = nextState;
      }
    );

    // Hủy listener khi component bị tháo
    return () => {
      huyTheoDoiMang();
      theoDoiApp.remove();
    };
  }, []);

  const mauTrangThai = !daKiemTra
    ? mau.chuPhu
    : online
      ? mau.xanh
      : mau.do;

  return (
    <SafeAreaView style={styles.manHinh}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={mau.nen}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.noiDung}
      >
        {/* Đầu hệ thống */}
        <View style={styles.dauTrang}>
          <View>
            <Text style={styles.maHeThong}>
              DEVICE MONITOR / 05
            </Text>
            <Text style={styles.tieuDe}>
              ARC CORE
            </Text>
          </View>

          <View style={styles.nhanTrangThai}>
            <View
              style={[
                styles.dauCham,
                { backgroundColor: mauTrangThai },
              ]}
            />

            <Text
              style={[
                styles.chuTrangThai,
                { color: mauTrangThai },
              ]}
            >
              {!daKiemTra
                ? 'SCAN'
                : online
                  ? 'ONLINE'
                  : 'OFFLINE'}
            </Text>
          </View>
        </View>

        {/* Đường phân cách HUD */}
        <View style={styles.duongHUD}>
          <View style={styles.doanSang} />
        </View>

        {/* Lò phản ứng trung tâm */}
        <View style={styles.khuLoi}>
          <Text style={styles.maLoi}>
            ━━  CORE / 01  ━━
          </Text>

          <Pressable
            onPress={dieuKhienLoi}
            disabled={!daKiemTra}
            accessibilityRole="button"
            accessibilityLabel="Điều khiển kết nối mô phỏng"
            style={({ pressed }) => ({
              width: '100%',
              alignItems: 'center',
              opacity: pressed ? 0.75 : 1,
              transform: [
                { scale: pressed ? 0.97 : 1 },
              ],
            })}
          >
            <LoPhanUng online={online} />
          </Pressable>

          <Text
            style={[
              styles.tenLoi,
              {
                color: !daKiemTra
                  ? mau.chuPhu
                  : online
                    ? mau.cyan
                    : mau.do,
              },
            ]}
          >
            {!daKiemTra
              ? 'ĐANG KIỂM TRA'
              : online
                ? 'LÕI ĐANG HOẠT ĐỘNG'
                : 'LÕI MẤT KẾT NỐI'}
          </Text>

          <Text style={styles.huongDan}>
            CHẠM LÕI ĐỂ ĐIỀU KHIỂN
          </Text>

          <Text style={styles.cheDo}>
            {giaLap === null
              ? 'Chế độ: Giám sát mạng thật'
              : 'Chế độ: Mô phỏng'}
          </Text>

          {giaLap !== null && (
            <Pressable onPress={troVeMangThat}>
              <Text style={styles.khoiPhuc}>
                ↺ Trở về giám sát mạng thật
              </Text>
            </Pressable>
          )}
        </View>

        {/* Bảng trạng thái */}
        <BangTrangThai
          online={online}
          loaiMang={loaiMang}
          trangThaiApp={trangThaiApp}
        />

        {/* Nhật ký hệ thống */}
        <NhatKy suKien={suKien} />

        <Text style={styles.chanTrang}>
          ARC CORE  /  DEVICE STATE SYSTEM
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  manHinh: {
    flex: 1,
    backgroundColor: mau.nen,
  },

  noiDung: {
    padding: 18,
    paddingTop: 22,
    paddingBottom: 28,
    gap: 16,
  },

  dauTrang: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  maHeThong: {
    color: mau.cyan,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '600',
  },

  tieuDe: {
    color: mau.chu,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 3,
    marginTop: 4,
  },

  nhanTrangThai: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: mau.vien,
    borderRadius: 6,
    backgroundColor: mau.bang,
  },

  dauCham: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  chuTrangThai: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },

  duongHUD: {
    height: 1,
    backgroundColor: mau.vien,
  },

  doanSang: {
    width: 75,
    height: 2,
    backgroundColor: mau.cyan,
  },

  khuLoi: {
    alignItems: 'center',
    gap: 5,
    paddingVertical: 8,
  },

  maLoi: {
    color: mau.chuPhu,
    fontSize: 10,
    letterSpacing: 3,
  },

  tenLoi: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 2,
    textAlign: 'center',
  },

  huongDan: {
    color: mau.cyan,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '600',
    marginTop: 8,
  },

  cheDo: {
    color: mau.chuPhu,
    fontSize: 12,
    marginTop: 4,
  },

  khoiPhuc: {
    color: mau.cyan,
    fontSize: 12,
    paddingVertical: 8,
    textDecorationLine: 'underline',
  },

  chanTrang: {
    color: mau.chuPhu,
    fontSize: 9,
    letterSpacing: 2,
    textAlign: 'center',
  },
});