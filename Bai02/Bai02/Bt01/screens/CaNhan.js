
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import { MAU, BO_GOC } from '../styles/mauSac';

const CAC_MUC = [
  { id: '1', icon: '♡', ten: 'Địa điểm yêu thích', moTa: 'Những nơi bạn đã lưu' },
  { id: '2', icon: '⌖', ten: 'Hành trình của tôi', moTa: 'Những chuyến đi đáng nhớ' },
  { id: '3', icon: '◉', ten: 'Thông tin cá nhân', moTa: 'Cập nhật hồ sơ của bạn' },
  { id: '4', icon: '⚙', ten: 'Cài đặt ứng dụng', moTa: 'Tùy chỉnh trải nghiệm' },
  { id: '5', icon: '?', ten: 'Trợ giúp & hỗ trợ', moTa: 'Chúng tôi luôn sẵn sàng' },
];

export default function CaNhan() {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Tiêu đề */}
      <View style={styles.dauTrang}>
        <Text style={styles.nhan}>KHÔNG GIAN CỦA BẠN</Text>
        <Text style={styles.tieuDe}>Cá nhân</Text>
      </View>

      {/* Thẻ hồ sơ */}
      <View style={styles.theHoSo}>
        <View style={styles.hangHoSo}>
          <View style={styles.avatarVien}>
            <View style={styles.avatar}>
              <Text style={styles.avatarChu}>Đ</Text>
            </View>
          </View>

          <View style={styles.thongTinNguoiDung}>
            <Text style={styles.nhanHoSo}>NGƯỜI KHÁM PHÁ</Text>
            <Text style={styles.ten}>Xin chào, bạn!</Text>
            <Text style={styles.moTa}>
              Yêu Nha Trang, yêu những chuyến đi.
            </Text>
          </View>
        </View>

        <View style={styles.duongNgang} />

        <View style={styles.thanhThongTin}>
          <View style={styles.mucThongTin}>
            <Text style={styles.iconThongTin}>⌖</Text>
            <View>
              <Text style={styles.nhanThongTin}>THÀNH PHỐ YÊU THÍCH</Text>
              <Text style={styles.giaTriThongTin}>Nha Trang, Việt Nam</Text>
            </View>
          </View>

          <View style={styles.nhanDiaDiem}>
            <Text style={styles.chuDiaDiem}>ĐÃ CHỌN</Text>
          </View>
        </View>
      </View>

      {/* Thống kê */}
      <View style={styles.thongKe}>
        <View style={styles.oThongKe}>
          <Text style={styles.soThongKe}>03</Text>
          <Text style={styles.chuThongKe}>Địa điểm gợi ý</Text>
        </View>

        <View style={styles.vachDoc} />

        <View style={styles.oThongKe}>
          <Text style={styles.soThongKe}>01</Text>
          <Text style={styles.chuThongKe}>Thành phố</Text>
        </View>

        <View style={styles.vachDoc} />

        <View style={styles.oThongKe}>
          <Text style={styles.soThongKe}>♥</Text>
          <Text style={styles.chuThongKe}>Yêu khám phá</Text>
        </View>
      </View>

      {/* Danh sách tiện ích */}
      <View style={styles.khuVucMuc}>
        <Text style={styles.tieuDeMuc}>Tài khoản của bạn</Text>
        <Text style={styles.moTaMuc}>
          Quản lý và tùy chỉnh trải nghiệm
        </Text>

        {CAC_MUC.map((item) => (
          <Pressable
            key={item.id}
            style={({ pressed }) => [
              styles.theMuc,
              pressed && styles.theMucNhan,
            ]}
          >
            <View style={styles.iconMuc}>
              <Text style={styles.iconMucChu}>{item.icon}</Text>
            </View>

            <View style={styles.noiDungMuc}>
              <Text style={styles.tenMuc}>{item.ten}</Text>
              <Text style={styles.moTaMucNho}>{item.moTa}</Text>
            </View>

            <Text style={styles.muiTen}>›</Text>
          </Pressable>
        ))}
      </View>

      {/* Chân trang */}
      <View style={styles.chanTrang}>
        <Text style={styles.logo}>NHA TRANG ƠI!</Text>
        <Text style={styles.phienBan}>PHIÊN BẢN 1.0.0</Text>
        <Text style={styles.loiChao}>
          Cảm ơn bạn đã đồng hành cùng chúng mình!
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

  dauTrang: {
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 20,
  },

  nhan: {
    color: MAU.do,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  tieuDe: {
    color: MAU.chu,
    fontSize: 29,
    fontWeight: '900',
    marginTop: 7,
  },

  theHoSo: {
    marginHorizontal: 22,
    padding: 18,
    backgroundColor: MAU.bienDam,
    borderRadius: BO_GOC.lon,
  },

  hangHoSo: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatarVien: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: MAU.vang,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: MAU.bien,
    borderWidth: 3,
    borderColor: MAU.trang,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarChu: {
    color: MAU.trang,
    fontSize: 32,
    fontWeight: '900',
  },

  thongTinNguoiDung: {
    flex: 1,
    marginLeft: 15,
  },

  nhanHoSo: {
    color: MAU.vang,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },

  ten: {
    color: MAU.trang,
    fontSize: 21,
    fontWeight: '900',
    marginTop: 6,
  },

  moTa: {
    color: '#D8EDF4',
    fontSize: 11,
    marginTop: 5,
  },

  duongNgang: {
    height: 1,
    backgroundColor: '#477F94',
    marginVertical: 18,
  },

  thanhThongTin: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  mucThongTin: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconThongTin: {
    color: MAU.vang,
    fontSize: 24,
    marginRight: 10,
  },

  nhanThongTin: {
    color: '#B9D8E4',
    fontSize: 9,
    fontWeight: '800',
  },

  giaTriThongTin: {
    color: MAU.trang,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 5,
  },

  nhanDiaDiem: {
    backgroundColor: '#286E83',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },

  chuDiaDiem: {
    color: MAU.vang,
    fontSize: 8,
    fontWeight: '900',
  },

  thongKe: {
    marginHorizontal: 22,
    marginTop: 16,
    paddingVertical: 17,
    paddingHorizontal: 8,
    backgroundColor: MAU.trang,
    borderRadius: BO_GOC.lon,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  oThongKe: {
    flex: 1,
    alignItems: 'center',
  },

  soThongKe: {
    color: MAU.bien,
    fontSize: 20,
    fontWeight: '900',
  },

  chuThongKe: {
    color: MAU.chuPhu,
    fontSize: 9,
    marginTop: 5,
  },

  vachDoc: {
    width: 1,
    height: 35,
    backgroundColor: MAU.vien,
  },

  khuVucMuc: {
    marginHorizontal: 22,
    marginTop: 28,
  },

  tieuDeMuc: {
    color: MAU.chu,
    fontSize: 18,
    fontWeight: '900',
  },

  moTaMuc: {
    color: MAU.chuPhu,
    fontSize: 11,
    marginTop: 5,
    marginBottom: 14,
  },

  theMuc: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: MAU.trang,
    padding: 12,
    borderRadius: BO_GOC.vua,
    marginBottom: 10,
  },

  theMucNhan: {
    opacity: 0.75,
  },

  iconMuc: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: MAU.bienNhat,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconMucChu: {
    color: MAU.bien,
    fontSize: 22,
    fontWeight: '800',
  },

  noiDungMuc: {
    flex: 1,
    marginLeft: 12,
  },

  tenMuc: {
    color: MAU.chu,
    fontSize: 13,
    fontWeight: '800',
  },

  moTaMucNho: {
    color: MAU.chuPhu,
    fontSize: 10,
    marginTop: 4,
  },

  muiTen: {
    color: MAU.bien,
    fontSize: 25,
    marginHorizontal: 5,
  },

  chanTrang: {
    alignItems: 'center',
    paddingTop: 18,
    paddingBottom: 30,
  },

  logo: {
    color: MAU.bien,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 1,
  },

  phienBan: {
    color: MAU.chuPhu,
    fontSize: 8,
    fontWeight: '800',
    marginTop: 5,
    letterSpacing: 1,
  },

  loiChao: {
    color: MAU.chuPhu,
    fontSize: 10,
    marginTop: 10,
  },
});
