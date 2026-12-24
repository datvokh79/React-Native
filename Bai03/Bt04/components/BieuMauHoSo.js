import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Alert,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

import { mau } from '../styles/BangMau';
import { NenHoaVan } from './HoaVan';

import {
  hoSoRong,
  kiemTraHoSo,
  chuanHoaHoSo,
} from '../utils/KiemTraHoSo';

// Thành phần nhập thông tin dùng chung
function TruongNhap({
  nhan,
  giaTri,
  thayDoi,
  goiY,
  loi,
  loaiBanPhim = 'default',
}) {
  return (
    <View style={styles.truong}>
      <Text style={styles.nhan}>
        {nhan} <Text style={styles.sao}>*</Text>
      </Text>

      <TextInput
        style={[
          styles.oNhap,
          loi && styles.oNhapLoi,
        ]}
        value={giaTri}
        onChangeText={thayDoi}
        placeholder={goiY}
        placeholderTextColor="#8A969F"
        keyboardType={loaiBanPhim}
        autoCapitalize={
          loaiBanPhim === 'email-address'
            ? 'none'
            : 'sentences'
        }
        autoCorrect={false}
      />

      {loi ? (
        <Text style={styles.thongBaoLoi}>
          {loi}
        </Text>
      ) : null}
    </View>
  );
}

export default function BieuMauHoSo({
  hoSo,
  luuHoSo,
  huy,
}) {
  const [duLieu, setDuLieu] = useState({
    ...hoSoRong,
    ...(hoSo || {}),
    anhDaiDien: hoSo?.anhDaiDien || '',
  });

  const [loi, setLoi] = useState({});
  const [dangChonAnh, setDangChonAnh] =
    useState(false);

  // Cập nhật dữ liệu khi nhập
  const thayDoi = (tenTruong, giaTri) => {
    setDuLieu((cu) => ({
      ...cu,
      [tenTruong]: giaTri,
    }));

    setLoi((cu) => ({
      ...cu,
      [tenTruong]: '',
    }));
  };

  // Chọn ảnh từ thư viện
  const chonAnh = async () => {
    if (dangChonAnh) return;

    try {
      setDangChonAnh(true);

      const quyen =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!quyen.granted) {
        Alert.alert(
          'Cần quyền truy cập',
          'Vui lòng cấp quyền truy cập thư viện ảnh.'
        );
        return;
      }

      const ketQua =
        await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [3, 4],
          quality: 0.3,
          base64: true,
        });

      if (ketQua.canceled) return;

      const anh = ketQua.assets?.[0];

      if (!anh?.base64) {
        Alert.alert(
          'Lỗi ảnh',
          'Không thể đọc dữ liệu ảnh. Vui lòng thử lại.'
        );
        return;
      }

      const loaiAnh = anh.mimeType || 'image/jpeg';

      thayDoi(
        'anhDaiDien',
        `data:${loaiAnh};base64,${anh.base64}`
      );
    } catch (loi) {
      console.warn('Lỗi chọn ảnh:', loi);

      Alert.alert(
        'Không thể chọn ảnh',
        'Vui lòng thử lại.'
      );
    } finally {
      setDangChonAnh(false);
    }
  };

  // Bỏ ảnh đang chọn
  const boAnh = () => {
    thayDoi('anhDaiDien', '');
  };

  // Kiểm tra và lưu hồ sơ
  const xuLyLuu = () => {
    const ketQua = kiemTraHoSo(duLieu);

    setLoi(ketQua);

    if (Object.keys(ketQua).length === 0) {
      luuHoSo(chuanHoaHoSo(duLieu));
    }
  };

  const truongDuLieu = [
    {
      key: 'maSinhVien',
      nhan: 'Mã sinh viên',
      goiY: 'Nhập mã sinh viên',
    },
    {
      key: 'hoTen',
      nhan: 'Họ và tên',
      goiY: 'Nhập họ và tên',
    },
    {
      key: 'lop',
      nhan: 'Lớp',
      goiY: 'Nhập tên lớp',
    },
    {
      key: 'email',
      nhan: 'Email',
      goiY: 'Nhập địa chỉ email',
      loaiBanPhim: 'email-address',
    },
    {
      key: 'soThich',
      nhan: 'Sở thích',
      goiY: 'Nhiếp ảnh, Du lịch, Lập trình...',
    },
  ];

  return (
    <KeyboardAvoidingView
      style={styles.manHinh}
      behavior={
        Platform.OS === 'ios' ? 'padding' : undefined
      }
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.noiDung}
      >
        <View style={styles.thanhTren}>
          <TouchableOpacity onPress={huy}>
            <Ionicons
              name="arrow-back"
              size={25}
              color={mau.vangSang}
            />
          </TouchableOpacity>

          <Text style={styles.tieuDe}>
            {hoSo ? 'Chỉnh sửa hồ sơ' : 'Tạo hồ sơ'}
          </Text>
        </View>

        <View style={styles.trangGiay}>
          <NenHoaVan />

          <View style={styles.noiDungGiay}>
            <Text style={styles.tieuDeGiay}>
              THÔNG TIN SINH VIÊN
            </Text>

            <Text style={styles.phuDe}>
              STUDENT PROFILE
            </Text>

            {/* Khu vực chọn ảnh đại diện */}
            <View style={styles.khuVucAnh}>
              <TouchableOpacity
                style={styles.khungAnh}
                onPress={chonAnh}
                disabled={dangChonAnh}
                activeOpacity={0.8}
              >
                {duLieu.anhDaiDien ? (
                  <Image
                    source={{ uri: duLieu.anhDaiDien }}
                    style={styles.anhChanDung}
                    resizeMode="cover"
                  />
                ) : (
                  <Ionicons
                    name="person-outline"
                    size={54}
                    color={mau.chuPhu}
                  />
                )}

                <View style={styles.nutMayAnh}>
                  <Ionicons
                    name="camera"
                    size={16}
                    color={mau.trang}
                  />
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={chonAnh}
                disabled={dangChonAnh}
              >
                <Text style={styles.chuChonAnh}>
                  {duLieu.anhDaiDien
                    ? 'Thay đổi ảnh chân dung'
                    : 'Chọn ảnh chân dung'}
                </Text>
              </TouchableOpacity>

              {duLieu.anhDaiDien ? (
                <TouchableOpacity onPress={boAnh}>
                  <Text style={styles.chuXoaAnh}>
                    Bỏ ảnh
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>

            {/* Các trường thông tin */}
            {truongDuLieu.map((t) => (
              <TruongNhap
                key={t.key}
                nhan={t.nhan}
                goiY={t.goiY}
                giaTri={duLieu[t.key]}
                thayDoi={(v) => thayDoi(t.key, v)}
                loi={loi[t.key]}
                loaiBanPhim={t.loaiBanPhim}
              />
            ))}

            <Text style={styles.ghiChu}>
              Các sở thích cách nhau bằng dấu phẩy.
            </Text>

            <TouchableOpacity
              style={styles.nutLuu}
              onPress={xuLyLuu}
            >
              <Ionicons
                name="checkmark-circle-outline"
                size={21}
                color={mau.trang}
              />

              <Text style={styles.chuNut}>
                Lưu hồ sơ
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  manHinh: {
    flex: 1,
    backgroundColor: mau.navy,
  },

  noiDung: {
    padding: 16,
    paddingBottom: 30,
  },

  thanhTren: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 18,
  },

  tieuDe: {
    color: mau.trang,
    fontSize: 21,
    fontWeight: '600',
  },

  trangGiay: {
    backgroundColor: mau.giayKem,
    borderRadius: 16,
    overflow: 'hidden',
  },

  noiDungGiay: {
    padding: 25,
  },

  tieuDeGiay: {
    color: mau.chuChinh,
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  phuDe: {
    textAlign: 'center',
    color: mau.chuPhu,
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 4,
    marginBottom: 22,
  },

  // Giao diện ảnh chân dung
  khuVucAnh: {
    alignItems: 'center',
    marginBottom: 24,
  },

  khungAnh: {
    width: 105,
    height: 140,
    borderWidth: 2,
    borderColor: mau.navySang,
    borderRadius: 8,
    backgroundColor: '#D7E0E5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  anhChanDung: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },

  nutMayAnh: {
    position: 'absolute',
    right: -8,
    bottom: -8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: mau.navy,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: mau.giayKem,
  },

  chuChonAnh: {
    color: mau.navy,
    fontWeight: '600',
    fontSize: 14,
    marginTop: 14,
  },

  chuXoaAnh: {
    color: mau.doXoa,
    fontSize: 12,
    marginTop: 6,
  },

  // Giao diện các trường nhập
  truong: {
    marginBottom: 14,
  },

  nhan: {
    color: mau.chuChinh,
    fontWeight: '600',
    marginBottom: 6,
    fontSize: 14,
  },

  sao: {
    color: mau.doXoa,
  },

  oNhap: {
    borderWidth: 1,
    borderColor: '#C7B9A6',
    backgroundColor: '#FFFAF2',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 12,
    color: mau.chuChinh,
    fontSize: 15,
  },

  oNhapLoi: {
    borderColor: mau.doXoa,
  },

  thongBaoLoi: {
    color: mau.doXoa,
    fontSize: 12,
    marginTop: 4,
  },

  ghiChu: {
    color: mau.chuPhu,
    fontSize: 12,
    marginBottom: 12,
  },

  nutLuu: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: mau.navy,
    padding: 15,
    borderRadius: 12,
  },

  chuNut: {
    color: mau.trang,
    fontWeight: 'bold',
    fontSize: 16,
  },
});