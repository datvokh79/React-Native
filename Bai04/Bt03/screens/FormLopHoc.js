
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import mauSac from '../utils/mauSac';

export default function FormLopHoc({
  lop,
  onLuu,
  onDong,
}) {
  const [tenLop, setTenLop] = useState(lop ? lop.name : '');
  const [loi, setLoi] = useState('');
  const [dangLuu, setDangLuu] = useState(false);

  const dangSua = Boolean(lop);

  useEffect(() => {
    setTenLop(lop ? lop.name : '');
    setLoi('');
  }, [lop]);

  const xuLyLuu = async () => {
    const ten = tenLop.trim();

    if (!ten) {
      setLoi('Vui lòng nhập tên lớp học.');
      return;
    }

    if (ten.length < 2 || ten.length > 50) {
      setLoi('Tên lớp phải từ 2 đến 50 ký tự.');
      return;
    }

    try {
      setDangLuu(true);
      setLoi('');

      await onLuu(ten);
    } catch (error) {
      setLoi(error.message || 'Không thể lưu lớp học.');
    } finally {
      setDangLuu(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.khung}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dauForm}>
          <View style={styles.iconForm}>
            <MaterialCommunityIcons
              name={dangSua ? 'pencil-outline' : 'school-outline'}
              size={30}
              color={mauSac.xanhNgoc}
            />
          </View>

          <Text style={styles.tieuDe}>
            {dangSua ? 'Cập nhật lớp học' : 'Thêm lớp học mới'}
          </Text>

          <Text style={styles.moTa}>
            {dangSua
              ? 'Chỉnh sửa tên lớp trong hệ thống.'
              : 'Nhập thông tin để tạo lớp học mới.'}
          </Text>
        </View>

        <View style={styles.theForm}>
          <Text style={styles.nhan}>TÊN LỚP HỌC</Text>

          <TextInput
            style={styles.oNhap}
            value={tenLop}
            onChangeText={(value) => {
              setTenLop(value);
              setLoi('');
            }}
            placeholder="Ví dụ: CD-CNTT18B"
            placeholderTextColor={mauSac.chuPhu}
            maxLength={50}
            autoFocus
          />

          <Text style={styles.huongDan}>
            Tên lớp tối đa 50 ký tự.
          </Text>

          {loi ? (
            <View style={styles.thongBaoLoi}>
              <MaterialCommunityIcons
                name="alert-circle-outline"
                size={17}
                color={mauSac.loi}
              />
              <Text style={styles.chuLoi}>{loi}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={[
              styles.nutLuu,
              dangLuu && { opacity: 0.6 },
            ]}
            onPress={xuLyLuu}
            disabled={dangLuu}
          >
            <MaterialCommunityIcons
              name="content-save-outline"
              size={19}
              color={mauSac.trang}
            />
            <Text style={styles.chuNutLuu}>
              {dangLuu ? 'Đang lưu...' : 'Lưu thông tin'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.nutHuy}
            onPress={onDong}
            disabled={dangLuu}
          >
            <Text style={styles.chuNutHuy}>Hủy bỏ</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  khung: {
    flex: 1,
  },

  dauForm: {
    alignItems: 'center',
    paddingTop: 25,
    paddingBottom: 22,
  },

  iconForm: {
    width: 70,
    height: 70,
    borderRadius: 23,
    backgroundColor: mauSac.xanhNgocNhat,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  tieuDe: {
    fontSize: 21,
    fontWeight: '900',
    color: mauSac.navy,
  },

  moTa: {
    color: mauSac.chuPhu,
    fontSize: 12,
    marginTop: 7,
  },

  theForm: {
    backgroundColor: mauSac.trang,
    padding: 19,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: mauSac.vien,
  },

  nhan: {
    fontSize: 11,
    fontWeight: '800',
    color: mauSac.chuChinh,
    marginBottom: 10,
    letterSpacing: 0.5,
  },

  oNhap: {
    height: 52,
    backgroundColor: mauSac.nen,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: mauSac.vien,
    paddingHorizontal: 14,
    fontSize: 14,
    color: mauSac.chuChinh,
  },

  huongDan: {
    fontSize: 10,
    color: mauSac.chuPhu,
    marginTop: 8,
  },

  thongBaoLoi: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0F0',
    padding: 10,
    borderRadius: 10,
    marginTop: 14,
    gap: 7,
  },

  chuLoi: {
    color: mauSac.loi,
    fontSize: 11,
    flex: 1,
  },

  nutLuu: {
    height: 50,
    backgroundColor: mauSac.navy,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
    marginTop: 23,
  },

  chuNutLuu: {
    color: mauSac.trang,
    fontSize: 13,
    fontWeight: '800',
  },

  nutHuy: {
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
  },

  chuNutHuy: {
    color: mauSac.chuPhu,
    fontSize: 12,
    fontWeight: '700',
  },
});
