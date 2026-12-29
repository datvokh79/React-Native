
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import {
  mauSac,
  kichThuoc,
  khoangCach,
  boGoc,
} from '../utils/mauSac';

import DauTrang from '../components/DauTrang';
import TheThongKe from '../components/TheThongKe';
import ThanhTimKiem from '../components/ThanhTimKiem';
import ChonDanhMuc from '../components/ChonDanhMuc';
import DanhSachGhiChu from '../components/DanhSachGhiChu';

export default function TrangChu({
  duLieuGhiChu,
  onTaoMoi,
  onMoChiTiet,
  onSuaGhiChu,
  onMoSaoLuu,
}) {
  const {
    danhSach,
    ghiChuHienThi,
    tuKhoa,
    setTuKhoa,
    danhMucDangChon,
    setDanhMucDangChon,
    thongKeDanhMuc,
    xoaGhiChu,
    dangTai,
    taiLaiDuLieu,
  } = duLieuGhiChu;

  const xuLyXoa = (ghiChu) => {
    Alert.alert(
      'Xóa ghi chú',
      `Bạn có chắc muốn xóa "${ghiChu.title}" không?`,
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => xoaGhiChu(ghiChu.id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <DauTrang onMoSaoLuu={onMoSaoLuu} />

      <View style={styles.noiDung}>
        <TheThongKe
          thongKe={thongKeDanhMuc}
          danhMucDangChon={danhMucDangChon}
          onChonDanhMuc={setDanhMucDangChon}
        />

        <ThanhTimKiem
          tuKhoa={tuKhoa}
          onThayDoi={setTuKhoa}
        />

        <View style={styles.hangDanhMuc}>
          <Text style={styles.tieuDeDanhMuc}>
            GHI CHÚ CỦA BẠN
          </Text>

          <Text style={styles.soLuong}>
            {ghiChuHienThi.length} mục
          </Text>
        </View>

        <ChonDanhMuc
          danhMucDangChon={danhMucDangChon}
          onChonDanhMuc={setDanhMucDangChon}
        />

        {dangTai ? (
          <View style={styles.dangTai}>
            <Text style={styles.chuDangTai}>
              Đang tải ghi chú...
            </Text>
          </View>
        ) : (
          <DanhSachGhiChu
            danhSach={ghiChuHienThi}
            onXem={onMoChiTiet}
            onSua={onSuaGhiChu}
            onXoa={xuLyXoa}
            onLamMoi={taiLaiDuLieu}
          />
        )}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.nutTao,
          pressed && styles.nutTaoNhan,
        ]}
        onPress={onTaoMoi}
      >
        <MaterialCommunityIcons
          name="plus"
          size={24}
          color={mauSac.trang}
        />

        <Text style={styles.chuNutTao}>
          Ghi chú mới
        </Text>
      </Pressable>
    </View>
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

  hangDanhMuc: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: khoangCach.lon,
    marginTop: khoangCach.nho,
    marginBottom: khoangCach.nho,
  },

  tieuDeDanhMuc: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.nho,
    fontWeight: '800',
    letterSpacing: 1,
  },

  soLuong: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.nho,
  },

  dangTai: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  chuDangTai: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.binhThuong,
  },

  nutTao: {
    position: 'absolute',
    right: khoangCach.lon,
    bottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: mauSac.nhan,
    paddingHorizontal: khoangCach.lon,
    paddingVertical: khoangCach.vua,
    borderRadius: boGoc.tron,
    gap: khoangCach.nho,
    elevation: 5,
  },

  nutTaoNhan: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },

  chuNutTao: {
    color: mauSac.trang,
    fontSize: kichThuoc.binhThuong,
    fontWeight: '700',
  },
});
