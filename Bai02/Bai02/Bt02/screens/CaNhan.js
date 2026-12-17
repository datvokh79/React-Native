import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { MAU, BO_GOC, KHOANG_CACH } from '../styles/mauSac';

const thongTin = [
  { nhan: 'Họ và tên', giaTri: 'Võ Tiến Đạt' },
  { nhan: 'Mã sinh viên', giaTri: 'CDCNTT18B09' },
  { nhan: 'Lớp', giaTri: 'CĐ-CNTT18B' },
  { nhan: 'Trường', giaTri: 'CĐ Kỹ thuật Công nghệ Nha Trang' },
];

const mucCaNhan = [
  { icon: '▤', ten: 'Kết quả học tập', moTa: 'Theo dõi thành tích học tập' },
  { icon: '◷', ten: 'Thời gian học', moTa: 'Quản lý thời gian biểu' },
  { icon: '⚙', ten: 'Cài đặt', moTa: 'Tùy chỉnh ứng dụng' },
  { icon: '?', ten: 'Giới thiệu ứng dụng', moTa: 'Thông tin về CAMPUS NOTE' },
];

export default function CaNhan() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.noiDung}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.nhan}>HỒ SƠ SINH VIÊN</Text>
      <Text style={styles.tieuDe}>Cá nhân</Text>
      <Text style={styles.moTa}>
        Không gian thông tin và hành trình học tập của bạn.
      </Text>

      <View style={styles.theHoSo}>
        <View style={styles.anhDaiDien}>
          <Text style={styles.chuAvatar}>Đ</Text>
        </View>

        <Text style={styles.ten}>
          Võ Tiến Đạt
        </Text>

        <Text style={styles.maLop}>
          SINH VIÊN · CĐ-CNTT18B
        </Text>

        <View style={styles.nhanSinhVien}>
          <Text style={styles.nhanSinhVienText}>
            ✦ SINH VIÊN CÔNG NGHỆ THÔNG TIN
          </Text>
        </View>
      </View>

      <View style={styles.hangTieuDe}>
        <Text style={styles.tieuDeMuc}>Thông tin cá nhân</Text>
        <Text style={styles.soMuc}>01</Text>
      </View>

      <View style={styles.theThongTin}>
        {thongTin.map((item, index) => (
          <View
            key={item.nhan}
            style={[
              styles.dongThongTin,
              index === thongTin.length - 1 && styles.dongCuoi,
            ]}
          >
            <Text style={styles.nhanThongTin}>
              {item.nhan}
            </Text>

            <Text style={styles.giaTriThongTin}>
              {item.giaTri}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.hangTieuDe}>
        <Text style={styles.tieuDeMuc}>Tiện ích</Text>
        <Text style={styles.soMuc}>02</Text>
      </View>

      {mucCaNhan.map((item, index) => (
        <TouchableOpacity
          key={index}
          activeOpacity={0.7}
          style={styles.theTienIch}
        >
          <View style={styles.iconTienIch}>
            <Text style={styles.iconText}>{item.icon}</Text>
          </View>

          <View style={styles.noiDungTienIch}>
            <Text style={styles.tenTienIch}>
              {item.ten}
            </Text>

            <Text style={styles.moTaTienIch}>
              {item.moTa}
            </Text>
          </View>

          <Text style={styles.muiTen}>›</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.chanTrang}>
        <Text style={styles.logoChanTrang}>CAMPUS NOTE</Text>
        <Text style={styles.phienBan}>PHIÊN BẢN 1.0.0</Text>
        <Text style={styles.cauNoi}>
          Học tập hôm nay, kiến tạo ngày mai.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MAU.nen,
  },

  noiDung: {
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  nhan: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: MAU.nauNhat,
    marginBottom: 10,
  },

  tieuDe: {
    fontSize: 32,
    fontWeight: '800',
    color: MAU.nau,
  },

  moTa: {
    fontSize: 13,
    color: MAU.nauNhat,
    marginTop: 8,
    lineHeight: 20,
  },

  theHoSo: {
    alignItems: 'center',
    backgroundColor: MAU.giay,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: MAU.vien,
    padding: 24,
    marginTop: 25,
    marginBottom: 30,
  },

  anhDaiDien: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: MAU.camNhat,
    borderWidth: 3,
    borderColor: MAU.trang,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  chuAvatar: {
    fontSize: 38,
    fontWeight: '800',
    color: MAU.cam,
  },

  ten: {
    fontSize: 21,
    fontWeight: '800',
    color: MAU.nau,
  },

  maLop: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: MAU.nauNhat,
    marginTop: 7,
  },

  nhanSinhVien: {
    backgroundColor: MAU.xanhNhat,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: BO_GOC.tron,
    marginTop: 16,
  },

  nhanSinhVienText: {
    fontSize: 9,
    fontWeight: '800',
    color: MAU.xanhReu,
  },

  hangTieuDe: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  tieuDeMuc: {
    fontSize: 18,
    fontWeight: '800',
    color: MAU.nau,
  },

  soMuc: {
    fontSize: 11,
    fontWeight: '800',
    color: MAU.cam,
  },

  theThongTin: {
    backgroundColor: MAU.giay,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: MAU.vien,
    paddingHorizontal: 15,
    marginBottom: 30,
  },

  dongThongTin: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: MAU.vien,
  },

  dongCuoi: {
    borderBottomWidth: 0,
  },

  nhanThongTin: {
    fontSize: 10,
    color: MAU.nauNhat,
    marginBottom: 6,
  },

  giaTriThongTin: {
    fontSize: 13,
    fontWeight: '700',
    color: MAU.nau,
  },

  theTienIch: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: MAU.giay,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: MAU.vien,
    padding: 13,
    marginBottom: 10,
  },

  iconTienIch: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: MAU.camNhat,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  iconText: {
    fontSize: 18,
    color: MAU.cam,
  },

  noiDungTienIch: {
    flex: 1,
  },

  tenTienIch: {
    fontSize: 13,
    fontWeight: '700',
    color: MAU.nau,
  },

  moTaTienIch: {
    fontSize: 10,
    color: MAU.nauNhat,
    marginTop: 5,
  },

  muiTen: {
    fontSize: 23,
    color: MAU.nauNhat,
    marginLeft: 8,
  },

  chanTrang: {
    alignItems: 'center',
    marginTop: 25,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: MAU.vien,
  },

  logoChanTrang: {
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 2,
    color: MAU.cam,
  },

  phienBan: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: MAU.nauNhat,
    marginTop: 7,
  },

  cauNoi: {
    fontSize: 11,
    fontStyle: 'italic',
    color: MAU.nauNhat,
    marginTop: 12,
  },
});