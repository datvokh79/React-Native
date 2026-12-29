
import React, { useState } from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import useGhiChu from './hooks/useGhiChu';

import TrangChu from './screens/TrangChu';
import TaoGhiChu from './screens/TaoGhiChu';
import ChiTietGhiChu from './screens/ChiTietGhiChu';
import SaoLuuDuLieu from './screens/SaoLuuDuLieu';

import { mauSac } from './utils/mauSac';

export default function App() {
  const duLieuGhiChu = useGhiChu();

  // Quản lý màn hình hiện tại
  const [manHinh, setManHinh] = useState('home');

  // Ghi nhớ ghi chú đang được xem hoặc chỉnh sửa
  const [ghiChuDangChon, setGhiChuDangChon] = useState(null);

  // Mở màn hình tạo ghi chú
  const moTaoMoi = () => {
    setGhiChuDangChon(null);
    setManHinh('create');
  };

  // Mở chi tiết ghi chú
  const moChiTiet = (ghiChu) => {
    setGhiChuDangChon(ghiChu);
    setManHinh('detail');
  };

  // Mở màn hình chỉnh sửa
  const moChinhSua = (ghiChu) => {
    setGhiChuDangChon(ghiChu);
    setManHinh('edit');
  };

  // Quay lại trang chủ
  const quayVeTrangChu = () => {
    setGhiChuDangChon(null);
    setManHinh('home');
  };

  // Lưu ghi chú mới hoặc nội dung chỉnh sửa
  const luuGhiChu = async (thongTin) => {
    try {
      if (manHinh === 'edit' && ghiChuDangChon) {
        await duLieuGhiChu.suaGhiChu(
          ghiChuDangChon.id,
          thongTin
        );
      } else {
        await duLieuGhiChu.themGhiChu(thongTin);
      }

      quayVeTrangChu();
    } catch (error) {
      throw error;
    }
  };

  // Xóa ghi chú từ màn hình chi tiết
  const xuLyXoaGhiChu = async (id) => {
    try {
      await duLieuGhiChu.xoaGhiChu(id);
      quayVeTrangChu();
    } catch (error) {
      throw error;
    }
  };

  // Mở màn hình sao lưu
  const moSaoLuu = () => {
    setManHinh('backup');
  };

  // Thanh điều hướng dưới
  const renderThanhDieuHuong = () => {
    if (manHinh !== 'home') return null;

    const cacTab = [
      {
        id: 'home',
        ten: 'Ghi chú',
        icon: 'notebook-outline',
      },
      {
        id: 'backup',
        ten: 'Sao lưu',
        icon: 'archive-outline',
      },
    ];

    return (
      <View style={styles.thanhDieuHuong}>
        {cacTab.map((tab) => {
          const dangChon = manHinh === tab.id;

          return (
            <Pressable
              key={tab.id}
              style={styles.nutTab}
              onPress={() => {
                if (tab.id === 'home') {
                  setManHinh('home');
                } else {
                  setManHinh('backup');
                }
              }}
            >
              <MaterialCommunityIcons
                name={tab.icon}
                size={22}
                color={dangChon ? mauSac.nhan : mauSac.chuPhu}
              />

              <Text
                style={[
                  styles.chuTab,
                  dangChon && styles.chuTabDangChon,
                ]}
              >
                {tab.ten}
              </Text>
            </Pressable>
          );
        })}
      </View>
    );
  };

  // Chọn nội dung hiển thị theo màn hình
  const renderManHinh = () => {
    switch (manHinh) {
      case 'create':
        return (
          <TaoGhiChu
            ghiChu={null}
            onLuu={luuGhiChu}
            onHuy={quayVeTrangChu}
            dangXuLy={duLieuGhiChu.dangXuLy}
          />
        );

      case 'edit':
        return (
          <TaoGhiChu
            ghiChu={ghiChuDangChon}
            onLuu={luuGhiChu}
            onHuy={quayVeTrangChu}
            dangXuLy={duLieuGhiChu.dangXuLy}
          />
        );

      case 'detail':
        return ghiChuDangChon ? (
          <ChiTietGhiChu
            ghiChu={ghiChuDangChon}
            onQuayLai={quayVeTrangChu}
            onChinhSua={() => moChinhSua(ghiChuDangChon)}
            onXoa={xuLyXoaGhiChu}
          />
        ) : null;

      case 'backup':
        return (
          <SaoLuuDuLieu
            duLieuGhiChu={duLieuGhiChu}
            onQuayLai={quayVeTrangChu}
          />
        );

      default:
        return (
          <TrangChu
            duLieuGhiChu={duLieuGhiChu}
            onTaoMoi={moTaoMoi}
            onMoChiTiet={moChiTiet}
            onSuaGhiChu={moChinhSua}
            onMoSaoLuu={moSaoLuu}
          />
        );
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={styles.container}
        edges={['top', 'bottom']}
      >
        <StatusBar
          barStyle="dark-content"
          backgroundColor={mauSac.nen}
        />

        <View style={styles.noiDung}>
          {renderManHinh()}
        </View>

        {renderThanhDieuHuong()}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mauSac.nen,
  },

  noiDung: {
    flex: 1,
  },

  thanhDieuHuong: {
    height: 68,
    backgroundColor: mauSac.thanhDieuHuong,
    borderTopWidth: 1,
    borderTopColor: mauSac.duongVien,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  nutTab: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 90,
    gap: 4,
  },

  chuTab: {
    fontSize: 12,
    color: mauSac.chuPhu,
  },

  chuTabDangChon: {
    color: mauSac.nhan,
    fontWeight: '700',
  },
});
