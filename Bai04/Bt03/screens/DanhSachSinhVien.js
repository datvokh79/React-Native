
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import mauSac from '../utils/mauSac';
import useSinhVien from '../hooks/useSinhVien';
import useLopHoc from '../hooks/useLopHoc';

import TheSinhVien from '../components/TheSinhVien';
import ThanhTimKiem from '../components/ThanhTimKiem';
import FormSinhVien from './FormSinhVien';
import ChiTietSinhVien from './ChiTietSinhVien';

export default function DanhSachSinhVien() {
  const {
    danhSachSinhVien,
    dangTai,
    loi,
    tuKhoa,
    lopDangChon,
    cotSapXep,
    thuTu,
    themMoi,
    capNhat,
    xoa,
    timKiem,
    locLop,
    sapXep,
  } = useSinhVien();

  const { danhSachLop } = useLopHoc();

  const [hienForm, setHienForm] = useState(false);
  const [sinhVienDangSua, setSinhVienDangSua] = useState(null);
  const [sinhVienDangXem, setSinhVienDangXem] = useState(null);
  const [hienBoLoc, setHienBoLoc] = useState(false);

  const moThemMoi = () => {
    setSinhVienDangSua(null);
    setHienForm(true);
  };

  const moSua = (sinhVien) => {
    setSinhVienDangSua(sinhVien);
    setSinhVienDangXem(null);
    setHienForm(true);
  };

  const dongForm = () => {
    setHienForm(false);
    setSinhVienDangSua(null);
  };

  const luuSinhVien = async (duLieu) => {
    if (sinhVienDangSua) {
      await capNhat(sinhVienDangSua.id, duLieu);
    } else {
      await themMoi(duLieu);
    }

    dongForm();
  };

  const xacNhanXoa = (sinhVien) => {
    Alert.alert(
      'Xóa sinh viên',
      `Bạn có chắc muốn xóa ${sinhVien.fullname}?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await xoa(sinhVien.id);
              setSinhVienDangXem(null);
              Alert.alert('Thành công', 'Đã xóa sinh viên.');
            } catch (error) {
              Alert.alert('Lỗi', error.message);
            }
          },
        },
      ]
    );
  };

  const chonSapXep = (cot) => {
    const chieuMoi = cotSapXep === cot && thuTu === 'ASC'
      ? 'DESC'
      : 'ASC';

    sapXep(cot, chieuMoi);
  };

  if (hienForm) {
    return (
      <View style={styles.container}>
        <View style={styles.thanhDau}>
          <TouchableOpacity style={styles.nutQuayLai} onPress={dongForm}>
            <MaterialCommunityIcons
              name="arrow-left"
              size={22}
              color={mauSac.navy}
            />
          </TouchableOpacity>

          <Text style={styles.tieuDeThanh}>
            {sinhVienDangSua ? 'Chỉnh sửa sinh viên' : 'Thêm sinh viên'}
          </Text>
        </View>

        <FormSinhVien
          sinhVien={sinhVienDangSua}
          danhSachLop={danhSachLop}
          onLuu={luuSinhVien}
          onDong={dongForm}
        />
      </View>
    );
  }

  if (sinhVienDangXem) {
    return (
      <ChiTietSinhVien
        sinhVien={sinhVienDangXem}
        onDong={() => setSinhVienDangXem(null)}
        onSua={() => moSua(sinhVienDangXem)}
      />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.dauTrang}>
        <View>
          <Text style={styles.tieuDe}>Sinh viên</Text>
          <Text style={styles.moTa}>
            Quản lý hồ sơ và kết quả học tập
          </Text>
        </View>

        <TouchableOpacity style={styles.nutThem} onPress={moThemMoi}>
          <MaterialCommunityIcons
            name="plus"
            size={22}
            color={mauSac.trang}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.thongKeNhanh}>
        <MaterialCommunityIcons
          name="account-group"
          size={22}
          color={mauSac.xanhNgoc}
        />

        <Text style={styles.chuThongKe}>
          {danhSachSinhVien.length} sinh viên
        </Text>

        <View style={{ flex: 1 }} />

        <TouchableOpacity onPress={() => setHienBoLoc(true)}>
          <View style={styles.nutLoc}>
            <MaterialCommunityIcons
              name="filter-variant"
              size={18}
              color={mauSac.navy}
            />
            <Text style={styles.chuLoc}>Lọc</Text>
          </View>
        </TouchableOpacity>
      </View>

      <ThanhTimKiem
        value={tuKhoa}
        onChangeText={timKiem}
        placeholder="Tìm theo mã hoặc họ tên..."
      />

      <View style={styles.hangSapXep}>
        <Text style={styles.tieuDeDanhSach}>Danh sách sinh viên</Text>

        <View style={styles.nhomSapXep}>
          <TouchableOpacity
            style={[
              styles.nutSapXep,
              cotSapXep === 'fullname' && styles.nutSapXepChon,
            ]}
            onPress={() => chonSapXep('fullname')}
          >
            <Text style={[
              styles.chuSapXep,
              cotSapXep === 'fullname' && styles.chuSapXepChon,
            ]}>
              Tên
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.nutSapXep,
              cotSapXep === 'score' && styles.nutSapXepChon,
            ]}
            onPress={() => chonSapXep('score')}
          >
            <Text style={[
              styles.chuSapXep,
              cotSapXep === 'score' && styles.chuSapXepChon,
            ]}>
              Điểm
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {dangTai ? (
        <View style={styles.trangThai}>
          <ActivityIndicator size="large" color={mauSac.xanhNgoc} />
          <Text style={styles.chuTrong}>Đang tải sinh viên...</Text>
        </View>
      ) : loi ? (
        <View style={styles.trangThai}>
          <Text style={styles.chuLoi}>{loi}</Text>
        </View>
      ) : (
        <FlatList
          data={danhSachSinhVien}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TheSinhVien
              sinhVien={item}
              onXem={setSinhVienDangXem}
              onSua={moSua}
              onXoa={xacNhanXoa}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.danhSach}
          ListEmptyComponent={
            <View style={styles.trangThai}>
              <MaterialCommunityIcons
                name="account-search-outline"
                size={42}
                color={mauSac.chuPhu}
              />
              <Text style={styles.chuTrong}>
                {tuKhoa
                  ? 'Không tìm thấy sinh viên phù hợp.'
                  : 'Chưa có sinh viên nào.'}
              </Text>
            </View>
          }
        />
      )}

      <Modal
        visible={hienBoLoc}
        transparent
        animationType="fade"
        onRequestClose={() => setHienBoLoc(false)}
      >
        <View style={styles.nenModal}>
          <TouchableOpacity
            style={styles.nenTrong}
            onPress={() => setHienBoLoc(false)}
          />

          <View style={styles.theLoc}>
            <Text style={styles.tieuDeLoc}>Lọc theo lớp học</Text>

            <TouchableOpacity
              style={styles.motLuaChon}
              onPress={() => {
                locLop(null);
                setHienBoLoc(false);
              }}
            >
              <Text style={styles.chuLuaChon}>Tất cả lớp</Text>
              {lopDangChon === null && (
                <MaterialCommunityIcons
                  name="check-circle"
                  color={mauSac.xanhNgoc}
                  size={20}
                />
              )}
            </TouchableOpacity>

            {danhSachLop.map((lop) => (
              <TouchableOpacity
                key={lop.id}
                style={styles.motLuaChon}
                onPress={() => {
                  locLop(lop.id);
                  setHienBoLoc(false);
                }}
              >
                <Text style={styles.chuLuaChon}>{lop.name}</Text>

                {Number(lopDangChon) === Number(lop.id) && (
                  <MaterialCommunityIcons
                    name="check-circle"
                    color={mauSac.xanhNgoc}
                    size={20}
                  />
                )}
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={styles.nutDongLoc}
              onPress={() => setHienBoLoc(false)}
            >
              <Text style={styles.chuDongLoc}>Hoàn tất</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingBottom: 15,
  },
  tieuDe: {
    fontSize: 23,
    fontWeight: '900',
    color: mauSac.navy,
  },
  moTa: {
    color: mauSac.chuPhu,
    fontSize: 11,
    marginTop: 5,
  },
  nutThem: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: mauSac.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thongKeNhanh: {
    backgroundColor: mauSac.trang,
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
    borderWidth: 1,
    borderColor: mauSac.vien,
    gap: 8,
  },
  chuThongKe: {
    fontSize: 12,
    fontWeight: '800',
    color: mauSac.chuChinh,
  },
  nutLoc: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: mauSac.xanhNgocNhat,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
  },
  chuLoc: {
    color: mauSac.navy,
    fontSize: 11,
    fontWeight: '800',
  },
  hangSapXep: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 12,
  },
  tieuDeDanhSach: {
    fontSize: 14,
    color: mauSac.chuChinh,
    fontWeight: '800',
  },
  nhomSapXep: {
    flexDirection: 'row',
    gap: 6,
  },
  nutSapXep: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    backgroundColor: mauSac.trang,
    borderRadius: 9,
  },
  nutSapXepChon: {
    backgroundColor: mauSac.navy,
  },
  chuSapXep: {
    fontSize: 10,
    color: mauSac.chuPhu,
    fontWeight: '700',
  },
  chuSapXepChon: {
    color: mauSac.trang,
  },
  danhSach: {
    paddingBottom: 25,
  },
  trangThai: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    gap: 10,
  },
  chuTrong: {
    color: mauSac.chuPhu,
    fontSize: 12,
    textAlign: 'center',
  },
  chuLoi: {
    color: mauSac.loi,
    fontSize: 12,
    textAlign: 'center',
  },
  thanhDau: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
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
    fontSize: 16,
    fontWeight: '800',
    color: mauSac.navy,
  },
  nenModal: {
    flex: 1,
    backgroundColor: '#00000066',
    justifyContent: 'center',
    padding: 25,
  },
  nenTrong: {
    ...StyleSheet.absoluteFillObject,
  },
  theLoc: {
    backgroundColor: mauSac.trang,
    borderRadius: 20,
    padding: 18,
    maxHeight: '75%',
  },
  tieuDeLoc: {
    fontSize: 17,
    fontWeight: '900',
    color: mauSac.navy,
    marginBottom: 15,
  },
  motLuaChon: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: mauSac.vien,
  },
  chuLuaChon: {
    fontSize: 13,
    color: mauSac.chuChinh,
  },
  nutDongLoc: {
    height: 45,
    borderRadius: 12,
    backgroundColor: mauSac.navy,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
  },
  chuDongLoc: {
    color: mauSac.trang,
    fontWeight: '800',
    fontSize: 12,
  },
});
