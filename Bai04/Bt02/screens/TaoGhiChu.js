
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import {
  mauSac,
  kichThuoc,
  khoangCach,
  boGoc,
} from '../utils/mauSac';

import { danhMuc } from '../utils/danhMuc';

export default function TaoGhiChu({
  ghiChu,
  onLuu,
  onHuy,
  dangXuLy = false,
}) {
  const dangChinhSua = Boolean(ghiChu);

  const [tieuDe, setTieuDe] = useState('');
  const [noiDung, setNoiDung] = useState('');
  const [danhMucChon, setDanhMucChon] = useState('personal');

  useEffect(() => {
    if (ghiChu) {
      setTieuDe(ghiChu.title || '');
      setNoiDung(ghiChu.content || '');
      setDanhMucChon(ghiChu.category || 'other');
    } else {
      setTieuDe('');
      setNoiDung('');
      setDanhMucChon('personal');
    }
  }, [ghiChu]);

  const xuLyLuu = () => {
    const tieuDeHopLe = tieuDe.trim();
    const noiDungHopLe = noiDung.trim();

    if (!tieuDeHopLe) {
      Alert.alert('Thiếu tiêu đề', 'Bạn hãy nhập tiêu đề ghi chú.');
      return;
    }

    if (!noiDungHopLe) {
      Alert.alert('Thiếu nội dung', 'Bạn hãy nhập nội dung ghi chú.');
      return;
    }

    onLuu({
      title: tieuDeHopLe,
      content: noiDungHopLe,
      category: danhMucChon,
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.thanhDau}>
        <Pressable onPress={onHuy} style={styles.nutQuayLai}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={23}
            color={mauSac.chuChinh}
          />
        </Pressable>

        <Text style={styles.tieuDeTrang}>
          {dangChinhSua ? 'CHỈNH SỬA GHI CHÚ' : 'GHI CHÚ MỚI'}
        </Text>

        <View style={styles.khoangTrong} />
      </View>

      <ScrollView
        contentContainerStyle={styles.noiDungTrang}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.nhanPhu}>MARGIN / YOUR NOTEBOOK</Text>

        <Text style={styles.tieuDeChinh}>
          {dangChinhSua ? 'Viết lại ý tưởng.' : 'Có điều gì muốn lưu lại?'}
        </Text>

        <Text style={styles.moTa}>
          Một suy nghĩ nhỏ hôm nay có thể trở thành điều quan trọng ngày mai.
        </Text>

        <Text style={styles.nhanTruong}>TIÊU ĐỀ</Text>

        <TextInput
          style={styles.oTieuDe}
          value={tieuDe}
          onChangeText={setTieuDe}
          placeholder="Đặt tên cho ghi chú..."
          placeholderTextColor={mauSac.chuPhu}
          maxLength={100}
          returnKeyType="next"
        />

        <Text style={styles.nhanTruong}>DANH MỤC</Text>

        <View style={styles.luoiDanhMuc}>
          {danhMuc.map((item) => {
            const dangChon = danhMucChon === item.id;

            return (
              <Pressable
                key={item.id}
                onPress={() => setDanhMucChon(item.id)}
                style={[
                  styles.theDanhMuc,
                  dangChon && {
                    borderColor: item.color,
                    backgroundColor: item.background,
                  },
                ]}
              >
                <MaterialCommunityIcons
                  name={item.icon}
                  size={19}
                  color={item.color}
                />

                <Text
                  style={[
                    styles.chuDanhMuc,
                    dangChon && { color: item.color },
                  ]}
                >
                  {item.name}
                </Text>

                {dangChon && (
                  <MaterialCommunityIcons
                    name="check-circle"
                    size={16}
                    color={item.color}
                  />
                )}
              </Pressable>
            );
          })}
        </View>

        <View style={styles.hangNoiDung}>
          <Text style={styles.nhanTruong}>NỘI DUNG</Text>

          <Text style={styles.demKyTu}>
            {noiDung.length} ký tự
          </Text>
        </View>

        <TextInput
          style={styles.oNoiDung}
          value={noiDung}
          onChangeText={setNoiDung}
          placeholder="Bắt đầu viết những điều bạn muốn lưu giữ..."
          placeholderTextColor={mauSac.chuPhu}
          multiline
          textAlignVertical="top"
          maxLength={10000}
        />

        <Text style={styles.ghiChuCuoi}>
          Ghi chú sẽ được lưu trên thiết bị của bạn.
        </Text>

        <Pressable
          onPress={xuLyLuu}
          disabled={dangXuLy}
          style={({ pressed }) => [
            styles.nutLuu,
            pressed && styles.nutLuuNhan,
            dangXuLy && styles.nutBiKhoa,
          ]}
        >
          <MaterialCommunityIcons
            name="content-save-outline"
            size={21}
            color={mauSac.trang}
          />

          <Text style={styles.chuNutLuu}>
            {dangXuLy ? 'Đang lưu...' : 'Lưu ghi chú'}
          </Text>
        </Pressable>

        <Pressable onPress={onHuy} style={styles.nutHuy}>
          <Text style={styles.chuNutHuy}>Hủy bỏ</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mauSac.nen,
  },

  thanhDau: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: khoangCach.lon,
    borderBottomWidth: 1,
    borderBottomColor: mauSac.duongVien,
  },

  nutQuayLai: {
    width: 38,
    height: 38,
    justifyContent: 'center',
  },

  tieuDeTrang: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.nho,
    fontWeight: '800',
    letterSpacing: 1,
  },

  khoangTrong: {
    width: 38,
  },

  noiDungTrang: {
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

  tieuDeChinh: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.tieuDe,
    fontWeight: '800',
    marginTop: khoangCach.vua,
  },

  moTa: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.binhThuong,
    lineHeight: 23,
    marginTop: khoangCach.nho,
    marginBottom: khoangCach.ratLon,
  },

  nhanTruong: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.nho,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: khoangCach.nho,
  },

  oTieuDe: {
    height: 54,
    backgroundColor: mauSac.the,
    borderWidth: 1,
    borderColor: mauSac.duongVien,
    borderRadius: boGoc.vua,
    paddingHorizontal: khoangCach.lon,
    color: mauSac.chuChinh,
    fontSize: kichThuoc.binhThuong,
    marginBottom: khoangCach.lon,
  },

  luoiDanhMuc: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: khoangCach.nho,
    marginBottom: khoangCach.lon,
  },

  theDanhMuc: {
    width: '48%',
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: khoangCach.nho,
    paddingHorizontal: khoangCach.nho,
    borderWidth: 1,
    borderColor: mauSac.duongVien,
    borderRadius: boGoc.vua,
    backgroundColor: mauSac.the,
  },

  chuDanhMuc: {
    flex: 1,
    color: mauSac.chuPhu,
    fontSize: kichThuoc.nho,
    fontWeight: '600',
  },

  hangNoiDung: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  demKyTu: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.ratNho,
    marginBottom: khoangCach.nho,
  },

  oNoiDung: {
    minHeight: 210,
    backgroundColor: mauSac.the,
    borderWidth: 1,
    borderColor: mauSac.duongVien,
    borderRadius: boGoc.vua,
    padding: khoangCach.lon,
    color: mauSac.chuChinh,
    fontSize: kichThuoc.binhThuong,
    lineHeight: 24,
  },

  ghiChuCuoi: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.ratNho,
    marginTop: khoangCach.nho,
    marginBottom: khoangCach.lon,
  },

  nutLuu: {
    minHeight: 52,
    backgroundColor: mauSac.nhan,
    borderRadius: boGoc.vua,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: khoangCach.nho,
  },

  nutLuuNhan: {
    opacity: 0.85,
  },

  nutBiKhoa: {
    opacity: 0.55,
  },

  chuNutLuu: {
    color: mauSac.trang,
    fontSize: kichThuoc.binhThuong,
    fontWeight: '700',
  },

  nutHuy: {
    alignItems: 'center',
    padding: khoangCach.lon,
  },

  chuNutHuy: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.binhThuong,
    fontWeight: '600',
  },
});
