import React, { useEffect, useState } from 'react';
import {
  View,
  ActivityIndicator,
  StatusBar,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native';

import BiaHoChieu from './components/BiaHoChieu';
import TrangHoSo from './components/TrangHoSo';
import BieuMauHoSo from './components/BieuMauHoSo';
import HoSoTrong from './components/HoSoTrong';
import HopThoai from './components/HopThoai';

import { mau } from './styles/BangMau';

import {
  docHoSo,
  luuHoSo,
  xoaHoSo,
} from './services/LuuHoSo';

export default function App() {
  const [manHinh, setManHinh] = useState('bia');
  const [hoSo, setHoSo] = useState(null);
  const [dangTai, setDangTai] = useState(true);
  const [dangXuLy, setDangXuLy] = useState(false);

  const [hopThoai, setHopThoai] = useState({
    hienThi: false,
    tieuDe: '',
    noiDung: '',
    laXoa: false,
  });

  const thongBao = (tieuDe, noiDung) => {
    setHopThoai({
      hienThi: true,
      tieuDe,
      noiDung,
      laXoa: false,
    });
  };

  const dongHopThoai = () => {
    setHopThoai((cu) => ({
      ...cu,
      hienThi: false,
    }));
  };

  useEffect(() => {
    async function taiDuLieu() {
      try {
        const duLieu = await docHoSo();
        setHoSo(duLieu);
      } catch (loi) {
        thongBao(
          'Không thể tải hồ sơ',
          'Đã xảy ra lỗi khi đọc dữ liệu đã lưu.'
        );
      } finally {
        setDangTai(false);
      }
    }

    taiDuLieu();
  }, []);

  const moHoSo = () => {
    setManHinh(hoSo ? 'hoSo' : 'trong');
  };

  const luuDuLieu = async (duLieuMoi) => {
    if (dangXuLy) return;

    setDangXuLy(true);

    try {
      await luuHoSo(duLieuMoi);

      setHoSo(duLieuMoi);
      setManHinh('hoSo');

      thongBao(
        'Lưu thành công',
        'Hồ sơ sinh viên đã được lưu trên thiết bị.'
      );
    } catch (loi) {
      thongBao(
        'Không thể lưu',
        'Vui lòng kiểm tra và thử lại.'
      );
    } finally {
      setDangXuLy(false);
    }
  };

  const yeuCauXoa = () => {
    setHopThoai({
      hienThi: true,
      tieuDe: 'Xóa hồ sơ?',
      noiDung:
        'Bạn có chắc chắn muốn xóa hồ sơ cá nhân? Dữ liệu đã xóa sẽ không thể khôi phục.',
      laXoa: true,
    });
  };

  const xacNhanXoa = async () => {
    if (dangXuLy) return;

    setDangXuLy(true);

    try {
      await xoaHoSo();

      setHoSo(null);
      setManHinh('trong');

      thongBao(
        'Đã xóa hồ sơ',
        'Dữ liệu hồ sơ đã được xóa.'
      );
    } catch (loi) {
      thongBao(
        'Không thể xóa',
        'Đã xảy ra lỗi khi xóa hồ sơ.'
      );
    } finally {
      setDangXuLy(false);
    }
  };

  const huyBieuMau = () => {
    setManHinh(hoSo ? 'hoSo' : 'trong');
  };

  return (
    <SafeAreaView style={styles.ungDung}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={mau.navy}
      />

      {dangTai ? (
        <View style={styles.dangTai}>
          <ActivityIndicator
            size="large"
            color={mau.vangSang}
          />
        </View>
      ) : (
        <>
          {manHinh === 'bia' && (
            <BiaHoChieu moHoSo={moHoSo} />
          )}

          {manHinh === 'trong' && (
            <HoSoTrong
              taoHoSo={() => setManHinh('bieuMau')}
              quayVe={() => setManHinh('bia')}
            />
          )}

          {manHinh === 'hoSo' && hoSo && (
            <TrangHoSo
              hoSo={hoSo}
              suaHoSo={() => setManHinh('bieuMau')}
              xoaHoSo={yeuCauXoa}
              quayVe={() => setManHinh('bia')}
            />
          )}

          {manHinh === 'bieuMau' && (
            <BieuMauHoSo
              hoSo={hoSo}
              luuHoSo={luuDuLieu}
              huy={huyBieuMau}
            />
          )}
        </>
      )}

      <HopThoai
        hienThi={hopThoai.hienThi}
        tieuDe={hopThoai.tieuDe}
        noiDung={hopThoai.noiDung}
        laXoa={hopThoai.laXoa}
        dong={dongHopThoai}
        xacNhan={
          hopThoai.laXoa
            ? xacNhanXoa
            : undefined
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  ungDung: {
    flex: 1,
    backgroundColor: mau.navy,
  },
  dangTai: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});