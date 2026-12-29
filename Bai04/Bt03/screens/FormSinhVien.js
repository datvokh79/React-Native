
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
  FlatList,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import mauSac from '../utils/mauSac';
import { kiemTraSinhVien } from '../utils/kiemTraDuLieu';

export default function FormSinhVien({
  sinhVien,
  danhSachLop,
  onLuu,
  onDong,
}) {
  const [duLieu, setDuLieu] = useState({
    class_id: sinhVien?.class_id || '',
    code: sinhVien?.code || '',
    fullname: sinhVien?.fullname || '',
    email: sinhVien?.email || '',
    phone: sinhVien?.phone || '',
    score: sinhVien?.score !== undefined
      ? String(sinhVien.score)
      : '',
  });

  const [loi, setLoi] = useState('');
  const [truongLoi, setTruongLoi] = useState('');
  const [hienChonLop, setHienChonLop] = useState(false);
  const [dangLuu, setDangLuu] = useState(false);

  useEffect(() => {
    setDuLieu({
      class_id: sinhVien?.class_id || '',
      code: sinhVien?.code || '',
      fullname: sinhVien?.fullname || '',
      email: sinhVien?.email || '',
      phone: sinhVien?.phone || '',
      score: sinhVien?.score !== undefined
        ? String(sinhVien.score)
        : '',
    });
    setLoi('');
    setTruongLoi('');
  }, [sinhVien]);

  const capNhatTruong = (ten, giaTri) => {
    setDuLieu((cu) => ({
      ...cu,
      [ten]: giaTri,
    }));

    setLoi('');
    setTruongLoi('');
  };

  const lopDuocChon = danhSachLop.find(
    (lop) => Number(lop.id) === Number(duLieu.class_id)
  );

  const xuLyLuu = async () => {
    const ketQuaKiemTra = kiemTraSinhVien(duLieu);

    if (!ketQuaKiemTra.hopLe) {
      setLoi(ketQuaKiemTra.thongBao);
      setTruongLoi(ketQuaKiemTra.truong);
      return;
    }

    try {
      setDangLuu(true);
      setLoi('');
      await onLuu(duLieu);
    } catch (error) {
      setLoi(error.message || 'Không thể lưu sinh viên.');
    } finally {
      setDangLuu(false);
    }
  };

  const hienTruong = (
    nhan,
    ten,
    placeholder,
    icon,
    tuyChon = {}
  ) => (
    <View style={styles.nhomTruong}>
      <Text style={styles.nhan}>{nhan}</Text>

      <View
        style={[
          styles.oNhap,
          truongLoi === ten && styles.oNhapLoi,
        ]}
      >
        <MaterialCommunityIcons
          name={icon}
          size={19}
          color={mauSac.chuPhu}
        />

        <TextInput
          style={styles.input}
          value={duLieu[ten]}
          onChangeText={(value) => capNhatTruong(ten, value)}
          placeholder={placeholder}
          placeholderTextColor={mauSac.chuPhu}
          keyboardType={tuyChon.keyboardType || 'default'}
          autoCapitalize={tuyChon.autoCapitalize || 'sentences'}
          maxLength={tuyChon.maxLength || 100}
        />
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.noiDung}
      >
        <View style={styles.dauTrang}>
          <View style={styles.iconDau}>
            <MaterialCommunityIcons
              name="account-edit-outline"
              size={30}
              color={mauSac.xanhNgoc}
            />
          </View>

          <Text style={styles.tieuDe}>
            {sinhVien ? 'Cập nhật sinh viên' : 'Thêm sinh viên'}
          </Text>

          <Text style={styles.moTa}>
            Điền đầy đủ thông tin hồ sơ sinh viên.
          </Text>
        </View>

        <View style={styles.theForm}>
          {hienTruong(
            'MÃ SINH VIÊN',
            'code',
            'Nhập mã sinh viên',
            'card-account-details-outline',
            { autoCapitalize: 'characters', maxLength: 30 }
          )}

          {hienTruong(
            'HỌ VÀ TÊN',
            'fullname',
            'Nhập họ và tên',
            'account-outline'
          )}

          {hienTruong(
            'ĐỊA CHỈ EMAIL',
            'email',
            'example@email.com',
            'email-outline',
            { keyboardType: 'email-address', autoCapitalize: 'none' }
          )}

          {hienTruong(
            'SỐ ĐIỆN THOẠI',
            'phone',
            'Nhập số điện thoại',
            'phone-outline',
            { keyboardType: 'phone-pad' }
          )}

          <View style={styles.nhomTruong}>
            <Text style={styles.nhan}>LỚP HỌC</Text>

            <TouchableOpacity
              style={[
                styles.oNhap,
                truongLoi === 'class_id' && styles.oNhapLoi,
              ]}
              onPress={() => setHienChonLop(true)}
            >
              <MaterialCommunityIcons
                name="google-classroom"
                size={19}
                color={mauSac.chuPhu}
              />

              <Text
                style={[
                  styles.chuChonLop,
                  !lopDuocChon && { color: mauSac.chuPhu },
                ]}
              >
                {lopDuocChon?.name || 'Chọn lớp học'}
              </Text>

              <MaterialCommunityIcons
                name="chevron-down"
                size={21}
                color={mauSac.chuPhu}
              />
            </TouchableOpacity>
          </View>

          {hienTruong(
            'ĐIỂM TRUNG BÌNH',
            'score',
            'Nhập điểm từ 0 đến 10',
            'star-outline',
            { keyboardType: 'decimal-pad' }
          )}

          {loi ? (
            <View style={styles.thongBaoLoi}>
              <MaterialCommunityIcons
                name="alert-circle-outline"
                size={18}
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
              size={20}
              color={mauSac.trang}
            />

            <Text style={styles.chuNut}>
              {dangLuu ? 'Đang lưu...' : 'Lưu thông tin'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.nutHuy}
            onPress={onDong}
            disabled={dangLuu}
          >
            <Text style={styles.chuHuy}>Hủy bỏ</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        visible={hienChonLop}
        transparent
        animationType="fade"
        onRequestClose={() => setHienChonLop(false)}
      >
        <View style={styles.lopNen}>
          <TouchableOpacity
            style={styles.lopNenTrong}
            onPress={() => setHienChonLop(false)}
          />

          <View style={styles.khungChon}>
            <Text style={styles.tieuDeChon}>Chọn lớp học</Text>

            <FlatList
              data={danhSachLop}
              keyExtractor={(item) => String(item.id)}
              ListEmptyComponent={
                <Text style={styles.chuTrong}>
                  Chưa có lớp học. Hãy tạo lớp trước.
                </Text>
              }
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.motLop}
                  onPress={() => {
                    capNhatTruong('class_id', item.id);
                    setHienChonLop(false);
                  }}
                >
                  <MaterialCommunityIcons
                    name="google-classroom"
                    size={20}
                    color={mauSac.xanhNgoc}
                  />

                  <Text style={styles.tenLop}>{item.name}</Text>

                  {Number(duLieu.class_id) === Number(item.id) && (
                    <MaterialCommunityIcons
                      name="check-circle"
                      size={20}
                      color={mauSac.xanhNgoc}
                    />
                  )}
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              style={styles.nutDong}
              onPress={() => setHienChonLop(false)}
            >
              <Text style={styles.chuHuy}>Đóng</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  noiDung: {
    paddingBottom: 25,
  },
  dauTrang: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  iconDau: {
    width: 66,
    height: 66,
    borderRadius: 22,
    backgroundColor: mauSac.xanhNgocNhat,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 13,
  },
  tieuDe: {
    fontSize: 21,
    color: mauSac.navy,
    fontWeight: '900',
  },
  moTa: {
    fontSize: 11,
    color: mauSac.chuPhu,
    marginTop: 6,
  },
  theForm: {
    backgroundColor: mauSac.trang,
    borderRadius: 20,
    padding: 17,
    borderWidth: 1,
    borderColor: mauSac.vien,
  },
  nhomTruong: {
    marginBottom: 17,
  },
  nhan: {
    fontSize: 10,
    fontWeight: '900',
    color: mauSac.chuChinh,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  oNhap: {
    minHeight: 49,
    borderRadius: 12,
    backgroundColor: mauSac.nen,
    borderWidth: 1,
    borderColor: mauSac.vien,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  oNhapLoi: {
    borderColor: mauSac.loi,
  },
  input: {
    flex: 1,
    fontSize: 12,
    color: mauSac.chuChinh,
    paddingVertical: 10,
  },
  chuChonLop: {
    flex: 1,
    fontSize: 12,
    color: mauSac.chuChinh,
  },
  thongBaoLoi: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0F0',
    padding: 10,
    borderRadius: 10,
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
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 20,
  },
  chuNut: {
    color: mauSac.trang,
    fontSize: 13,
    fontWeight: '800',
  },
  nutHuy: {
    height: 43,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chuHuy: {
    color: mauSac.chuPhu,
    fontWeight: '700',
    fontSize: 12,
  },
  lopNen: {
    flex: 1,
    backgroundColor: '#00000066',
    justifyContent: 'center',
    padding: 25,
  },
  lopNenTrong: {
    ...StyleSheet.absoluteFillObject,
  },
  khungChon: {
    backgroundColor: mauSac.trang,
    borderRadius: 20,
    padding: 18,
    maxHeight: '70%',
  },
  tieuDeChon: {
    fontSize: 17,
    fontWeight: '900',
    color: mauSac.navy,
    marginBottom: 15,
  },
  motLop: {
    minHeight: 49,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: mauSac.vien,
    gap: 10,
  },
  tenLop: {
    flex: 1,
    fontSize: 13,
    color: mauSac.chuChinh,
  },
  chuTrong: {
    textAlign: 'center',
    padding: 20,
    color: mauSac.chuPhu,
  },
  nutDong: {
    alignItems: 'center',
    padding: 13,
  },
});
