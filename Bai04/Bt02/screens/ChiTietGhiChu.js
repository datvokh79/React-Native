
import React from 'react';

import {
  View,
  Text,
  Pressable,
  ScrollView,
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

import { layDanhMuc } from '../utils/danhMuc';
import { dinhDangNgayGio } from '../utils/dinhDangNgay';

export default function ChiTietGhiChu({
  ghiChu,
  onQuayLai,
  onChinhSua,
  onXoa,
}) {
  if (!ghiChu) {
    return (
      <View style={styles.container}>
        <Text style={styles.khongCoDuLieu}>
          Không tìm thấy ghi chú.
        </Text>

        <Pressable onPress={onQuayLai}>
          <Text style={styles.nutQuayLaiText}>Quay lại</Text>
        </Pressable>
      </View>
    );
  }

  const danhMuc = layDanhMuc(ghiChu.category);

  const xuLyXoa = () => {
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
          onPress: () => onXoa(ghiChu.id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.thanhDau}>
        <Pressable
          onPress={onQuayLai}
          style={styles.nutIcon}
          hitSlop={8}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color={mauSac.chuChinh}
          />
        </Pressable>

        <Text style={styles.tieuDeThanh}>
          CHI TIẾT GHI CHÚ
        </Text>

        <Pressable
          onPress={xuLyXoa}
          style={styles.nutIcon}
          hitSlop={8}
        >
          <MaterialCommunityIcons
            name="trash-can-outline"
            size={22}
            color={mauSac.loi}
          />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.noiDungTrang}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.nhanPhu}>
          MARGIN / PERSONAL NOTE
        </Text>

        <View
          style={[
            styles.nhanDanhMuc,
            { backgroundColor: danhMuc.background },
          ]}
        >
          <MaterialCommunityIcons
            name={danhMuc.icon}
            size={16}
            color={danhMuc.color}
          />

          <Text
            style={[
              styles.chuDanhMuc,
              { color: danhMuc.color },
            ]}
          >
            {danhMuc.name}
          </Text>
        </View>

        <Text style={styles.tieuDe}>
          {ghiChu.title}
        </Text>

        <View style={styles.thongTinNgay}>
          <MaterialCommunityIcons
            name="clock-outline"
            size={16}
            color={mauSac.chuPhu}
          />

          <Text style={styles.ngayCapNhat}>
            Cập nhật lần cuối: {dinhDangNgayGio(ghiChu.updatedAt)}
          </Text>
        </View>

        <View style={styles.duongKe} />

        <Text style={styles.noiDung}>
          {ghiChu.content || 'Chưa có nội dung.'}
        </Text>

        <View style={styles.loiKet}>
          <View style={styles.duongKeNgan} />
          <Text style={styles.chuLoiKet}>
            END OF NOTE
          </Text>
          <View style={styles.duongKeNgan} />
        </View>
      </ScrollView>

      <View style={styles.thanhDuoi}>
        <Pressable
          onPress={onChinhSua}
          style={styles.nutChinhSua}
        >
          <MaterialCommunityIcons
            name="pencil-outline"
            size={20}
            color={mauSac.trang}
          />

          <Text style={styles.chuNutChinhSua}>
            Chỉnh sửa ghi chú
          </Text>
        </Pressable>
      </View>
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

  nutIcon: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tieuDeThanh: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.nho,
    fontWeight: '800',
    letterSpacing: 1,
  },

  noiDungTrang: {
    padding: khoangCach.lon,
    paddingBottom: 40,
  },

  nhanPhu: {
    color: mauSac.nhan,
    fontSize: kichThuoc.ratNho,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: khoangCach.vua,
    marginBottom: khoangCach.lon,
  },

  nhanDanhMuc: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: khoangCach.nho,
    paddingHorizontal: khoangCach.vua,
    paddingVertical: khoangCach.nho,
    borderRadius: boGoc.tron,
  },

  chuDanhMuc: {
    fontSize: kichThuoc.nho,
    fontWeight: '700',
  },

  tieuDe: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.tieuDe,
    fontWeight: '800',
    lineHeight: 38,
    marginTop: khoangCach.lon,
  },

  thongTinNgay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: khoangCach.nho,
    marginTop: khoangCach.vua,
  },

  ngayCapNhat: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.nho,
  },

  duongKe: {
    height: 1,
    backgroundColor: mauSac.duongVien,
    marginVertical: khoangCach.lon,
  },

  noiDung: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.binhThuong,
    lineHeight: 29,
  },

  loiKet: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: khoangCach.vua,
    marginTop: khoangCach.cucLon,
  },

  duongKeNgan: {
    flex: 1,
    height: 1,
    backgroundColor: mauSac.duongVien,
  },

  chuLoiKet: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.ratNho,
    fontWeight: '700',
    letterSpacing: 1.5,
  },

  thanhDuoi: {
    paddingHorizontal: khoangCach.lon,
    paddingTop: khoangCach.vua,
    paddingBottom: khoangCach.lon,
    borderTopWidth: 1,
    borderTopColor: mauSac.duongVien,
    backgroundColor: mauSac.the,
  },

  nutChinhSua: {
    minHeight: 52,
    borderRadius: boGoc.vua,
    backgroundColor: mauSac.nhan,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: khoangCach.nho,
  },

  chuNutChinhSua: {
    color: mauSac.trang,
    fontSize: kichThuoc.binhThuong,
    fontWeight: '700',
  },

  khongCoDuLieu: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.binhThuong,
    textAlign: 'center',
    marginTop: 100,
  },

  nutQuayLaiText: {
    color: mauSac.nhan,
    textAlign: 'center',
    marginTop: khoangCach.lon,
  },
});
