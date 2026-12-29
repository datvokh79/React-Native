
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import mauSac from '../utils/mauSac';
import {
  layChuCaiDau,
  dinhDangDiem,
  xepLoai,
} from '../utils/dinhDang';

export default function ChiTietSinhVien({
  sinhVien,
  onDong,
  onSua,
}) {
  if (!sinhVien) return null;

  const diem = Number(sinhVien.score);

  const thongTin = [
    {
      icon: 'card-account-details-outline',
      nhan: 'Mã sinh viên',
      giaTri: sinhVien.code,
    },
    {
      icon: 'google-classroom',
      nhan: 'Lớp học',
      giaTri: sinhVien.tenLop,
    },
    {
      icon: 'email-outline',
      nhan: 'Email',
      giaTri: sinhVien.email,
    },
    {
      icon: 'phone-outline',
      nhan: 'Số điện thoại',
      giaTri: sinhVien.phone,
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.thanhDau}>
        <TouchableOpacity style={styles.nutQuayLai} onPress={onDong}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={23}
            color={mauSac.navy}
          />
        </TouchableOpacity>

        <Text style={styles.tieuDeThanh}>Hồ sơ sinh viên</Text>

        <TouchableOpacity style={styles.nutSua} onPress={onSua}>
          <MaterialCommunityIcons
            name="pencil-outline"
            size={21}
            color={mauSac.xanhDuong}
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.theHoSo}>
          <View style={styles.avatar}>
            <Text style={styles.chuAvatar}>
              {layChuCaiDau(sinhVien.fullname)}
            </Text>
          </View>

          <Text style={styles.hoTen}>{sinhVien.fullname}</Text>
          <Text style={styles.maSV}>{sinhVien.code}</Text>

          <View style={styles.nhanLop}>
            <MaterialCommunityIcons
              name="google-classroom"
              size={15}
              color={mauSac.xanhNgoc}
            />
            <Text style={styles.chuLop}>{sinhVien.tenLop}</Text>
          </View>

          <View style={styles.duongKe} />

          <Text style={styles.nhanDiem}>ĐIỂM TRUNG BÌNH</Text>
          <Text style={styles.diem}>
            {dinhDangDiem(diem)}
            <Text style={styles.diemToiDa}> / 10</Text>
          </Text>

          <View style={styles.nhanXepLoai}>
            <Text style={styles.chuXepLoai}>
              {xepLoai(diem)}
            </Text>
          </View>
        </View>

        <View style={styles.theThongTin}>
          <Text style={styles.tieuDeMuc}>Thông tin cá nhân</Text>

          {thongTin.map((item) => (
            <View style={styles.motDong} key={item.nhan}>
              <View style={styles.iconThongTin}>
                <MaterialCommunityIcons
                  name={item.icon}
                  size={20}
                  color={mauSac.xanhNgoc}
                />
              </View>

              <View style={styles.noiDungDong}>
                <Text style={styles.nhanThongTin}>
                  {item.nhan}
                </Text>
                <Text style={styles.giaTriThongTin}>
                  {item.giaTri}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mauSac.nen,
    paddingHorizontal: 17,
  },
  thanhDau: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  nutSua: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EAF3FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  theHoSo: {
    backgroundColor: mauSac.navy,
    borderRadius: 22,
    padding: 22,
    alignItems: 'center',
    marginTop: 10,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 25,
    backgroundColor: '#FFFFFF24',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chuAvatar: {
    fontSize: 27,
    fontWeight: '900',
    color: mauSac.trang,
  },
  hoTen: {
    fontSize: 19,
    fontWeight: '900',
    color: mauSac.trang,
    marginTop: 14,
    textAlign: 'center',
  },
  maSV: {
    fontSize: 12,
    color: '#B9D1E7',
    marginTop: 5,
  },
  nhanLop: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF18',
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 7,
    marginTop: 12,
    gap: 6,
  },
  chuLop: {
    color: mauSac.trang,
    fontSize: 11,
  },
  duongKe: {
    height: 1,
    width: '100%',
    backgroundColor: '#FFFFFF25',
    marginVertical: 19,
  },
  nhanDiem: {
    fontSize: 10,
    color: '#B9D1E7',
    fontWeight: '700',
    letterSpacing: 1,
  },
  diem: {
    fontSize: 37,
    color: '#55D4CC',
    fontWeight: '900',
    marginTop: 5,
  },
  diemToiDa: {
    fontSize: 15,
    color: '#B9D1E7',
  },
  nhanXepLoai: {
    backgroundColor: '#FFFFFF20',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 6,
    marginTop: 8,
  },
  chuXepLoai: {
    color: mauSac.trang,
    fontSize: 11,
    fontWeight: '700',
  },
  theThongTin: {
    backgroundColor: mauSac.trang,
    borderRadius: 20,
    padding: 17,
    marginTop: 16,
    marginBottom: 20,
  },
  tieuDeMuc: {
    color: mauSac.navy,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 13,
  },
  motDong: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: mauSac.vien,
  },
  iconThongTin: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: mauSac.xanhNgocNhat,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noiDungDong: {
    flex: 1,
    marginLeft: 12,
  },
  nhanThongTin: {
    fontSize: 10,
    color: mauSac.chuPhu,
  },
  giaTriThongTin: {
    fontSize: 13,
    fontWeight: '700',
    color: mauSac.chuChinh,
    marginTop: 4,
  },
});
