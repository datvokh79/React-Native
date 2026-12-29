
import React, { useMemo, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import mauSac from '../utils/mauSac';
import useLopHoc from '../hooks/useLopHoc';

import TheLopHoc from '../components/TheLopHoc';
import FormLopHoc from './FormLopHoc';

export default function DanhSachLop() {
  const {
    danhSachLop,
    dangTai,
    loi,
    themMoi,
    capNhat,
    xoa,
  } = useLopHoc();

  const [tuKhoa, setTuKhoa] = useState('');
  const [lopDangSua, setLopDangSua] = useState(null);
  const [hienForm, setHienForm] = useState(false);

  const danhSachLoc = useMemo(() => {
    const tuTim = tuKhoa.trim().toLowerCase();

    if (!tuTim) return danhSachLop;

    return danhSachLop.filter((lop) =>
      lop.name.toLowerCase().includes(tuTim)
    );
  }, [danhSachLop, tuKhoa]);

  const tongSinhVien = danhSachLop.reduce(
    (tong, lop) => tong + Number(lop.soSinhVien || 0),
    0
  );

  const moThemMoi = () => {
    setLopDangSua(null);
    setHienForm(true);
  };

  const moSua = (lop) => {
    setLopDangSua(lop);
    setHienForm(true);
  };

  const dongForm = () => {
    setHienForm(false);
    setLopDangSua(null);
  };

  const luuLop = async (tenLop) => {
    if (lopDangSua) {
      await capNhat(lopDangSua.id, tenLop);
    } else {
      await themMoi(tenLop);
    }

    dongForm();
  };

  const xacNhanXoa = (lop) => {
    Alert.alert(
      'Xóa lớp học',
      `Bạn có chắc muốn xóa lớp "${lop.name}" không?`,
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await xoa(lop.id);
              Alert.alert('Thành công', 'Đã xóa lớp học.');
            } catch (error) {
              Alert.alert('Không thể xóa', error.message);
            }
          },
        },
      ]
    );
  };

  if (hienForm) {
    return (
      <View style={styles.container}>
        <View style={styles.thanhForm}>
          <TouchableOpacity
            style={styles.nutQuayLai}
            onPress={dongForm}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={23}
              color={mauSac.navy}
            />
          </TouchableOpacity>

          <Text style={styles.tieuDeThanh}>
            {lopDangSua ? 'Chỉnh sửa lớp' : 'Thêm lớp mới'}
          </Text>
        </View>

        <View style={styles.noiDungForm}>
          <FormLopHoc
            lop={lopDangSua}
            onLuu={luuLop}
            onDong={dongForm}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.dauTrang}>
        <View>
          <Text style={styles.tieuDe}>Lớp học</Text>
          <Text style={styles.moTa}>
            Quản lý danh sách lớp trong hệ thống
          </Text>
        </View>

        <TouchableOpacity
          style={styles.nutThem}
          onPress={moThemMoi}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name="plus"
            size={22}
            color={mauSac.trang}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.thongKe}>
        <View style={styles.theThongKe}>
          <View style={styles.iconThongKe}>
            <MaterialCommunityIcons
              name="google-classroom"
              size={23}
              color={mauSac.xanhDuong}
            />
          </View>

          <Text style={styles.soThongKe}>
            {danhSachLop.length}
          </Text>
          <Text style={styles.nhanThongKe}>Tổng số lớp</Text>
        </View>

        <View style={styles.theThongKe}>
          <View style={[styles.iconThongKe, { backgroundColor: '#DDF7F3' }]}>
            <MaterialCommunityIcons
              name="account-group"
              size={23}
              color={mauSac.xanhNgoc}
            />
          </View>

          <Text style={styles.soThongKe}>
            {tongSinhVien}
          </Text>
          <Text style={styles.nhanThongKe}>Tổng sinh viên</Text>
        </View>
      </View>

      <View style={styles.oTimKiem}>
        <MaterialCommunityIcons
          name="magnify"
          size={22}
          color={mauSac.chuPhu}
        />

        <TextInput
          style={styles.nhapTimKiem}
          placeholder="Tìm kiếm tên lớp..."
          placeholderTextColor={mauSac.chuPhu}
          value={tuKhoa}
          onChangeText={setTuKhoa}
        />

        {tuKhoa.length > 0 && (
          <TouchableOpacity onPress={() => setTuKhoa('')}>
            <MaterialCommunityIcons
              name="close-circle"
              size={19}
              color={mauSac.chuPhu}
            />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.hangDanhSach}>
        <Text style={styles.tieuDeDanhSach}>
          Danh sách lớp học
        </Text>

        <Text style={styles.soKetQua}>
          {danhSachLoc.length} lớp
        </Text>
      </View>

      {dangTai ? (
        <View style={styles.trangThai}>
          <ActivityIndicator size="large" color={mauSac.xanhNgoc} />
          <Text style={styles.chuTrangThai}>Đang tải dữ liệu...</Text>
        </View>
      ) : loi ? (
        <View style={styles.trangThai}>
          <MaterialCommunityIcons
            name="alert-circle-outline"
            size={35}
            color={mauSac.loi}
          />
          <Text style={styles.chuLoi}>{loi}</Text>
        </View>
      ) : (
        <FlatList
          data={danhSachLoc}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TheLopHoc
              lop={item}
              onSua={moSua}
              onXoa={xacNhanXoa}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.danhSach}
          ListEmptyComponent={
            <View style={styles.trangThai}>
              <MaterialCommunityIcons
                name="school-outline"
                size={42}
                color={mauSac.chuPhu}
              />

              <Text style={styles.chuTrong}>
                {tuKhoa
                  ? 'Không tìm thấy lớp phù hợp.'
                  : 'Chưa có lớp học nào.'}
              </Text>

              {!tuKhoa && (
                <Text style={styles.moTaTrong}>
                  Nhấn nút + để thêm lớp học đầu tiên.
                </Text>
              )}
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mauSac.nen,
    paddingHorizontal: 17,
  },

  dauTrang: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 19,
    paddingBottom: 16,
  },

  tieuDe: {
    fontSize: 23,
    fontWeight: '900',
    color: mauSac.navy,
  },

  moTa: {
    fontSize: 11,
    color: mauSac.chuPhu,
    marginTop: 5,
  },

  nutThem: {
    width: 44,
    height: 44,
    backgroundColor: mauSac.navy,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  thongKe: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 17,
  },

  theThongKe: {
    flex: 1,
    backgroundColor: mauSac.trang,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: mauSac.vien,
  },

  iconThongKe: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: '#EAF3FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  soThongKe: {
    fontSize: 24,
    color: mauSac.chuChinh,
    fontWeight: '900',
    marginTop: 9,
  },

  nhanThongKe: {
    fontSize: 11,
    color: mauSac.chuPhu,
    marginTop: 3,
  },

  oTimKiem: {
    height: 49,
    backgroundColor: mauSac.trang,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: mauSac.vien,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  nhapTimKiem: {
    flex: 1,
    fontSize: 12,
    color: mauSac.chuChinh,
  },

  hangDanhSach: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 23,
    marginBottom: 13,
  },

  tieuDeDanhSach: {
    fontSize: 15,
    fontWeight: '800',
    color: mauSac.chuChinh,
  },

  soKetQua: {
    color: mauSac.chuPhu,
    fontSize: 11,
  },

  danhSach: {
    paddingBottom: 20,
  },

  trangThai: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    gap: 10,
  },

  chuTrangThai: {
    fontSize: 12,
    color: mauSac.chuPhu,
  },

  chuTrong: {
    fontSize: 14,
    fontWeight: '700',
    color: mauSac.chuChinh,
    textAlign: 'center',
  },

  moTaTrong: {
    fontSize: 11,
    color: mauSac.chuPhu,
    textAlign: 'center',
  },

  chuLoi: {
    color: mauSac.loi,
    textAlign: 'center',
    fontSize: 12,
  },

  thanhForm: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    gap: 12,
  },

  nutQuayLai: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: mauSac.trang,
    justifyContent: 'center',
    alignItems: 'center',
  },

  tieuDeThanh: {
    fontSize: 17,
    fontWeight: '800',
    color: mauSac.navy,
  },

  noiDungForm: {
    flex: 1,
  },
});
