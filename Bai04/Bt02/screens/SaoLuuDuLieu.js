
import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import {
  mauSac,
  kichThuoc,
  khoangCach,
  boGoc,
} from '../utils/mauSac';

export default function SaoLuuDuLieu({
  duLieuGhiChu,
  onQuayLai,
}) {
  const {
    danhSach,
    saoLuuDuLieu,
    khoiPhucDuLieu,
    xoaTatCaGhiChu,
    dangXuLy,
    loi,
    xoaLoi,
  } = duLieuGhiChu;

  const xuLySaoLuu = async () => {
    try {
      const ketQua = await saoLuuDuLieu();

      Alert.alert(
        'Sao lưu thành công',
        `Đã sao lưu ${ketQua.count} ghi chú.`
      );
    } catch (error) {
      Alert.alert(
        'Không thể sao lưu',
        error.message || 'Đã xảy ra lỗi khi sao lưu dữ liệu.'
      );
    }
  };

  const xuLyKhoiPhuc = () => {
    Alert.alert(
      'Khôi phục dữ liệu',
      'Dữ liệu hiện tại sẽ được thay thế bằng bản sao lưu. Bạn có muốn tiếp tục?',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Khôi phục',
          onPress: async () => {
            try {
              const ketQua = await khoiPhucDuLieu();

              Alert.alert(
                'Khôi phục thành công',
                `Đã khôi phục ${ketQua.count} ghi chú.`
              );
            } catch (error) {
              Alert.alert(
                'Không thể khôi phục',
                error.message || 'Không tìm thấy bản sao lưu hợp lệ.'
              );
            }
          },
        },
      ]
    );
  };

  const xuLyXoaTatCa = () => {
    Alert.alert(
      'Xóa toàn bộ ghi chú',
      'Bạn có chắc chắn muốn xóa tất cả ghi chú không? Hãy đảm bảo đã sao lưu dữ liệu nếu cần.',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa tất cả',
          style: 'destructive',
          onPress: async () => {
            try {
              await xoaTatCaGhiChu();

              Alert.alert(
                'Đã xóa dữ liệu',
                'Toàn bộ ghi chú chính đã được xóa.'
              );
            } catch (error) {
              Alert.alert(
                'Không thể xóa',
                error.message || 'Đã xảy ra lỗi khi xóa dữ liệu.'
              );
            }
          },
        },
      ]
    );
  };

  const xuLyQuayLai = () => {
    if (dangXuLy) return;
    onQuayLai();
  };

  return (
    <View style={styles.container}>
      <View style={styles.thanhDau}>
        <Pressable
          onPress={xuLyQuayLai}
          style={styles.nutQuayLai}
          disabled={dangXuLy}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color={mauSac.chuChinh}
          />
        </Pressable>

        <Text style={styles.tieuDeThanh}>
          QUẢN LÝ DỮ LIỆU
        </Text>

        <View style={styles.khoangTrong} />
      </View>

      <ScrollView
        contentContainerStyle={styles.noiDung}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.nhanPhu}>
          MARGIN / DATA MANAGEMENT
        </Text>

        <Text style={styles.tieuDe}>
          Dữ liệu của bạn,
          {'\n'}luôn được bảo vệ.
        </Text>

        <Text style={styles.moTa}>
          Sao lưu để giữ lại những ghi chú quan trọng và khôi phục khi cần thiết.
        </Text>

        <View style={styles.theThongTin}>
          <View style={styles.bieuTuongThongTin}>
            <MaterialCommunityIcons
              name="notebook-check-outline"
              size={25}
              color={mauSac.nhan}
            />
          </View>

          <View style={styles.thongTin}>
            <Text style={styles.nhanThongTin}>
              TỔNG SỐ GHI CHÚ
            </Text>

            <Text style={styles.soLuong}>
              {danhSach.length}
            </Text>

            <Text style={styles.moTaThongTin}>
              Ghi chú đang được quản lý trên thiết bị
            </Text>
          </View>
        </View>

        <Text style={styles.tieuDeNhom}>
          SAO LƯU VÀ KHÔI PHỤC
        </Text>

        <Pressable
          style={styles.theChucNang}
          onPress={xuLySaoLuu}
          disabled={dangXuLy}
        >
          <View style={[styles.iconChucNang, { backgroundColor: '#F0DED5' }]}>
            <MaterialCommunityIcons
              name="cloud-upload-outline"
              size={24}
              color={mauSac.nhan}
            />
          </View>

          <View style={styles.noiDungChucNang}>
            <Text style={styles.tenChucNang}>
              Sao lưu dữ liệu
            </Text>

            <Text style={styles.moTaChucNang}>
              Tạo bản sao notes_backup.json
            </Text>
          </View>

          <MaterialCommunityIcons
            name="chevron-right"
            size={22}
            color={mauSac.chuPhu}
          />
        </Pressable>

        <Pressable
          style={styles.theChucNang}
          onPress={xuLyKhoiPhuc}
          disabled={dangXuLy}
        >
          <View style={[styles.iconChucNang, { backgroundColor: '#E0E8EF' }]}>
            <MaterialCommunityIcons
              name="cloud-download-outline"
              size={24}
              color="#647A91"
            />
          </View>

          <View style={styles.noiDungChucNang}>
            <Text style={styles.tenChucNang}>
              Khôi phục dữ liệu
            </Text>

            <Text style={styles.moTaChucNang}>
              Khôi phục từ bản sao lưu
            </Text>
          </View>

          <MaterialCommunityIcons
            name="chevron-right"
            size={22}
            color={mauSac.chuPhu}
          />
        </Pressable>

        <View style={styles.duongKe} />

        <Text style={styles.tieuDeNhom}>
          KHU VỰC NGUY HIỂM
        </Text>

        <Pressable
          style={styles.theXoa}
          onPress={xuLyXoaTatCa}
          disabled={dangXuLy}
        >
          <View style={styles.iconXoa}>
            <MaterialCommunityIcons
              name="delete-forever-outline"
              size={24}
              color={mauSac.loi}
            />
          </View>

          <View style={styles.noiDungChucNang}>
            <Text style={styles.tenXoa}>
              Xóa toàn bộ ghi chú
            </Text>

            <Text style={styles.moTaChucNang}>
              Xóa dữ liệu chính trên thiết bị
            </Text>
          </View>
        </Pressable>

        {loi ? (
          <View style={styles.theLoi}>
            <Text style={styles.chuLoi}>{loi}</Text>

            <Pressable onPress={xoaLoi}>
              <Text style={styles.nutDongLoi}>Đóng</Text>
            </Pressable>
          </View>
        ) : null}

        {dangXuLy ? (
          <Text style={styles.trangThai}>
            Đang xử lý dữ liệu...
          </Text>
        ) : null}

        <Text style={styles.ghiChuCuoi}>
          MARGIN – Lưu giữ những điều quan trọng.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mauSac.nen,
  },

  thanhDau: {
    height: 58,
    paddingHorizontal: khoangCach.lon,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: mauSac.duongVien,
  },

  nutQuayLai: {
    width: 38,
    height: 38,
    justifyContent: 'center',
  },

  tieuDeThanh: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.nho,
    fontWeight: '800',
    letterSpacing: 1,
  },

  khoangTrong: {
    width: 38,
  },

  noiDung: {
    padding: khoangCach.lon,
    paddingBottom: 45,
  },

  nhanPhu: {
    color: mauSac.nhan,
    fontSize: kichThuoc.ratNho,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: khoangCach.vua,
  },

  tieuDe: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.tieuDe,
    fontWeight: '800',
    lineHeight: 39,
    marginTop: khoangCach.vua,
  },

  moTa: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.binhThuong,
    lineHeight: 24,
    marginTop: khoangCach.nho,
    marginBottom: khoangCach.lon,
  },

  theThongTin: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: mauSac.the,
    borderRadius: boGoc.lon,
    borderWidth: 1,
    borderColor: mauSac.duongVien,
    padding: khoangCach.lon,
    marginBottom: khoangCach.cucLon,
  },

  bieuTuongThongTin: {
    width: 52,
    height: 52,
    borderRadius: boGoc.vua,
    backgroundColor: '#F0DED5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: khoangCach.lon,
  },

  thongTin: {
    flex: 1,
  },

  nhanThongTin: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.ratNho,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  soLuong: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.tieuDe,
    fontWeight: '800',
    marginVertical: 2,
  },

  moTaThongTin: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.ratNho,
  },

  tieuDeNhom: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.nho,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: khoangCach.vua,
  },

  theChucNang: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: mauSac.the,
    borderWidth: 1,
    borderColor: mauSac.duongVien,
    borderRadius: boGoc.vua,
    padding: khoangCach.vua,
    marginBottom: khoangCach.nho,
  },

  iconChucNang: {
    width: 46,
    height: 46,
    borderRadius: boGoc.vua,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: khoangCach.vua,
  },

  noiDungChucNang: {
    flex: 1,
  },

  tenChucNang: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.binhThuong,
    fontWeight: '700',
  },

  moTaChucNang: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.nho,
    marginTop: khoangCach.ratNho,
  },

  duongKe: {
    height: 1,
    backgroundColor: mauSac.duongVien,
    marginVertical: khoangCach.lon,
  },

  theXoa: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: mauSac.the,
    borderWidth: 1,
    borderColor: '#E7C9C4',
    borderRadius: boGoc.vua,
    padding: khoangCach.vua,
  },

  iconXoa: {
    width: 46,
    height: 46,
    borderRadius: boGoc.vua,
    backgroundColor: '#F6E6E3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: khoangCach.vua,
  },

  tenXoa: {
    color: mauSac.loi,
    fontSize: kichThuoc.binhThuong,
    fontWeight: '700',
  },

  theLoi: {
    backgroundColor: '#F6E6E3',
    borderRadius: boGoc.vua,
    padding: khoangCach.vua,
    marginTop: khoangCach.lon,
  },

  chuLoi: {
    color: mauSac.loi,
    fontSize: kichThuoc.nho,
  },

  nutDongLoi: {
    color: mauSac.loi,
    fontWeight: '700',
    marginTop: khoangCach.nho,
    textAlign: 'right',
  },

  trangThai: {
    color: mauSac.nhan,
    fontSize: kichThuoc.nho,
    textAlign: 'center',
    marginTop: khoangCach.lon,
  },

  ghiChuCuoi: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.nho,
    textAlign: 'center',
    marginTop: khoangCach.cucLon,
  },
});
