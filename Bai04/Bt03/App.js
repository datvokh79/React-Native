
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { Provider as PaperProvider } from 'react-native-paper';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import mauSac from './utils/mauSac';
import { khoiTaoCSDL } from './database/khoiTaoCSDL';

import TongQuan from './screens/TongQuan';
import DanhSachLop from './screens/DanhSachLop';
import DanhSachSinhVien from './screens/DanhSachSinhVien';
import ThongKe from './screens/ThongKe';

const cacTab = [
  {
    id: 'tongquan',
    ten: 'Tổng quan',
    icon: 'home-outline',
    iconChon: 'home',
  },
  {
    id: 'lophoc',
    ten: 'Lớp học',
    icon: 'school-outline',
    iconChon: 'school',
  },
  {
    id: 'sinhvien',
    ten: 'Sinh viên',
    icon: 'people-outline',
    iconChon: 'people',
  },
  {
    id: 'thongke',
    ten: 'Thống kê',
    icon: 'bar-chart-outline',
    iconChon: 'bar-chart',
  },
];

// Màn hình khởi động
function ManHinhKhoiDong() {
  return (
    <SafeAreaView style={styles.trangThai}>
      <View style={styles.logoKhoiDong}>
        <MaterialCommunityIcons
          name="school"
          size={38}
          color={mauSac.xanhNgoc}
        />
      </View>

      <Text style={styles.tenKhoiDong}>
        CLASSROOM DESK
      </Text>

      <Text style={styles.moTaKhoiDong}>
        Hệ thống quản lý sinh viên
      </Text>

      <ActivityIndicator
        size="large"
        color={mauSac.xanhNgoc}
        style={{ marginTop: 25 }}
      />

      <Text style={styles.chuKhoiDong}>
        Đang khởi tạo cơ sở dữ liệu...
      </Text>
    </SafeAreaView>
  );
}

// Màn hình lỗi
function ManHinhLoi({ thongBao, thuLai }) {
  return (
    <SafeAreaView style={styles.trangThai}>
      <MaterialCommunityIcons
        name="database-alert-outline"
        size={55}
        color={mauSac.loi}
      />

      <Text style={styles.tieuDeLoi}>
        Không thể khởi tạo dữ liệu
      </Text>

      <Text style={styles.moTaLoi}>
        {thongBao}
      </Text>

      <TouchableOpacity
        style={styles.nutThuLai}
        onPress={thuLai}
        activeOpacity={0.8}
      >
        <MaterialCommunityIcons
          name="refresh"
          size={19}
          color={mauSac.trang}
        />

        <Text style={styles.chuThuLai}>
          Thử lại
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// Ứng dụng chính
function AppChinh() {
  const [tabHienTai, setTabHienTai] = useState('tongquan');
  const [dangKhoiTao, setDangKhoiTao] = useState(true);
  const [loiCSDL, setLoiCSDL] = useState('');

  // Khởi tạo cơ sở dữ liệu
  const khoiTaoDuLieu = async () => {
    try {
      setDangKhoiTao(true);
      setLoiCSDL('');

      await khoiTaoCSDL();

      console.log('CLASSROOM DESK: SQLite đã sẵn sàng.');

      setDangKhoiTao(false);
    } catch (error) {
      console.error('Lỗi khởi tạo SQLite:', error);

      setLoiCSDL(
        error.message ||
        'Đã xảy ra lỗi khi kết nối cơ sở dữ liệu.'
      );

      setDangKhoiTao(false);
    }
  };

  useEffect(() => {
    khoiTaoDuLieu();
  }, []);

  // Chuyển đổi màn hình
  const hienThiManHinh = () => {
    switch (tabHienTai) {
      case 'lophoc':
        return <DanhSachLop key="lophoc" />;

      case 'sinhvien':
        return <DanhSachSinhVien key="sinhvien" />;

      case 'thongke':
        return <ThongKe key="thongke" />;

      case 'tongquan':
      default:
        return (
          <TongQuan
            key="tongquan"
            onChuyenManHinh={setTabHienTai}
          />
        );
    }
  };

  // Đang khởi tạo
  if (dangKhoiTao) {
    return <ManHinhKhoiDong />;
  }

  // Có lỗi cơ sở dữ liệu
  if (loiCSDL) {
    return (
      <ManHinhLoi
        thongBao={loiCSDL}
        thuLai={khoiTaoDuLieu}
      />
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={mauSac.navyDam}
      />

      {/* Thanh thương hiệu */}
      <View style={styles.header}>
        <View style={styles.hangHeader}>
          <View style={styles.logo}>
            <MaterialCommunityIcons
              name="school"
              size={27}
              color={mauSac.xanhNgoc}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.logoChu}>
              CLASSROOM DESK
            </Text>

            <Text style={styles.logoMoTa}>
              QUẢN LÝ HỌC TẬP THÔNG MINH
            </Text>
          </View>

          <View style={styles.nhanTrangThai}>
            <View style={styles.chamTrangThai} />
            <Text style={styles.chuTrangThai}>
              ONLINE
            </Text>
          </View>
        </View>
      </View>

      {/* Nội dung từng chức năng */}
      <View style={styles.khuVucNoiDung}>
        {hienThiManHinh()}
      </View>

      {/* Thanh điều hướng */}
      <View style={styles.thanhTab}>
        {cacTab.map((tab) => {
          const dangChon = tabHienTai === tab.id;

          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.motTab}
              activeOpacity={0.75}
              onPress={() => setTabHienTai(tab.id)}
            >
              <View
                style={[
                  styles.iconTab,
                  dangChon && styles.iconTabChon,
                ]}
              >
                <Ionicons
                  name={dangChon ? tab.iconChon : tab.icon}
                  size={22}
                  color={
                    dangChon
                      ? mauSac.tabChon
                      : mauSac.tabThuong
                  }
                />
              </View>

              <Text
                style={[
                  styles.tenTab,
                  dangChon && styles.tenTabChon,
                ]}
              >
                {tab.ten}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

// Thành phần gốc
export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <AppChinh />
      </PaperProvider>
    </SafeAreaProvider>
  );
}

// Giao diện
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mauSac.nen,
  },

  header: {
    backgroundColor: mauSac.navyDam,
    paddingTop: 12,
    paddingBottom: 17,
    paddingHorizontal: 20,
  },

  hangHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logo: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: '#FFFFFF18',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  logoChu: {
    fontSize: 18,
    fontWeight: '900',
    color: mauSac.trang,
    letterSpacing: 1,
  },

  logoMoTa: {
    fontSize: 9,
    color: '#B9D1E7',
    letterSpacing: 1,
    marginTop: 3,
  },

  nhanTrangThai: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#FFFFFF15',
    marginLeft: 5,
  },

  chamTrangThai: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: '#55D4A4',
    marginRight: 5,
  },

  chuTrangThai: {
    color: '#D5E8F2',
    fontSize: 8,
    fontWeight: '800',
  },

  khuVucNoiDung: {
    flex: 1,
    minHeight: 0,
  },

  thanhTab: {
    height: 68,
    flexDirection: 'row',
    backgroundColor: mauSac.thanhTab,
    borderTopWidth: 1,
    borderTopColor: mauSac.vien,
    paddingHorizontal: 7,
    paddingBottom: 5,
    paddingTop: 6,
  },

  motTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconTab: {
    width: 39,
    height: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconTabChon: {
    backgroundColor: '#DDF3F8',
  },

  tenTab: {
    fontSize: 10,
    color: mauSac.tabThuong,
    marginTop: 2,
  },

  tenTabChon: {
    color: mauSac.tabChon,
    fontWeight: '900',
  },

  trangThai: {
    flex: 1,
    backgroundColor: mauSac.nen,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  logoKhoiDong: {
    width: 82,
    height: 82,
    borderRadius: 26,
    backgroundColor: mauSac.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tenKhoiDong: {
    color: mauSac.navy,
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginTop: 18,
  },

  moTaKhoiDong: {
    color: mauSac.chuPhu,
    fontSize: 12,
    marginTop: 6,
  },

  chuKhoiDong: {
    color: mauSac.chuPhu,
    fontSize: 11,
    marginTop: 12,
  },

  tieuDeLoi: {
    color: mauSac.navy,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 15,
  },

  moTaLoi: {
    color: mauSac.chuPhu,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 9,
  },

  nutThuLai: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: mauSac.navy,
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 12,
    marginTop: 20,
  },

  chuThuLai: {
    color: mauSac.trang,
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 8,
  },
});
