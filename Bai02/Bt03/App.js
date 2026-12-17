import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  StatusBar,
  SafeAreaView,
} from 'react-native';

import sanPham from './data/sanPham';
import ProductCard from './components/ProductCard';
import DanhMuc from './components/DanhMuc';
import { MAU } from './styles/mauSac';

export default function App() {
  const [danhMucHienTai, setDanhMucHienTai] = useState('Tất cả');
  const [gioHang, setGioHang] = useState([]);

  // Lọc sản phẩm theo danh mục
  const sanPhamHienThi = danhMucHienTai === 'Tất cả'
    ? sanPham
    : sanPham.filter(
        (item) => item.danhMuc === danhMucHienTai
      );

  // Thêm sản phẩm vào giỏ hàng
  const themVaoGio = (item) => {
    setGioHang((danhSachCu) => [...danhSachCu, item]);
  };

  // Hiển thị từng sản phẩm
  const hienThiSanPham = ({ item }) => (
    <ProductCard
      sanPham={item}
      onThemVaoGio={themVaoGio}
    />
  );

  // Phần đầu danh sách
  const phanDauDanhSach = () => (
    <>
      {/* TIÊU ĐỀ */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>FRAME GEAR.</Text>
          <Text style={styles.phuDe}>
            THIẾT BỊ NHIẾP ẢNH CHÍNH HÃNG
          </Text>
        </View>

        <View style={styles.gioHang}>
          <Text style={styles.iconGio}>🛒</Text>

          <View style={styles.chamGio}>
            <Text style={styles.soLuongGio}>
              {gioHang.length}
            </Text>
          </View>
        </View>
      </View>

      {/* BANNER GIỚI THIỆU */}
      <View style={styles.banner}>
        <View style={styles.nhanBanner}>
          <Text style={styles.chuNhanBanner}>
            KHÔNG GIAN SÁNG TẠO
          </Text>
        </View>

        <Text style={styles.tieuDeBanner}>
          Lưu giữ khoảnh khắc,{'\n'}
          <Text style={styles.chuVang}>
            tạo nên dấu ấn.
          </Text>
        </Text>

        <Text style={styles.moTaBanner}>
          Khám phá thiết bị nhiếp ảnh dành cho hành trình sáng tạo của bạn.
        </Text>

        <View style={styles.duongTrangTri} />
      </View>

      {/* DANH MỤC */}
      <View style={styles.khuDanhMuc}>
        <Text style={styles.tieuDeDanhMuc}>
          DANH MỤC THIẾT BỊ
        </Text>

        <DanhMuc
          dangChon={danhMucHienTai}
          onChon={setDanhMucHienTai}
        />
      </View>

      {/* TIÊU ĐỀ SẢN PHẨM */}
      <View style={styles.tieuDeDanhSach}>
        <View>
          <Text style={styles.tieuDeMuc}>
            Sản phẩm dành cho bạn
          </Text>

          <Text style={styles.soLuong}>
            ĐANG HIỂN THỊ {sanPhamHienThi.length} SẢN PHẨM
          </Text>
        </View>

        <Text style={styles.nhanSapXep}>
          MỚI NHẤT ↓
        </Text>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.manHinh}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={MAU.nen}
      />

      {/* DANH SÁCH CUỘN TOÀN MÀN HÌNH */}
      <FlatList
        data={sanPhamHienThi}
        renderItem={hienThiSanPham}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        ListHeaderComponent={phanDauDanhSach}
        ListEmptyComponent={
          <Text style={styles.khongCoSanPham}>
            Chưa có sản phẩm trong danh mục này.
          </Text>
        }
        style={styles.khuVucCuon}
        contentContainerStyle={styles.danhSach}
        columnWrapperStyle={styles.hangSanPham}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />

      {/* THANH ĐIỀU HƯỚNG CỐ ĐỊNH */}
      <View style={styles.thanhDuoi}>
        <View style={styles.mucMenuDangChon}>
          <Text style={styles.iconMenuDangChon}>⌂</Text>
          <Text style={styles.chuMenuDangChon}>Trang chủ</Text>
        </View>

        <View style={styles.mucMenu}>
          <Text style={styles.iconMenu}>▦</Text>
          <Text style={styles.chuMenu}>Sản phẩm</Text>
        </View>

        <View style={styles.mucMenu}>
          <Text style={styles.iconMenu}>♡</Text>
          <Text style={styles.chuMenu}>Yêu thích</Text>
        </View>

        <View style={styles.mucMenu}>
          <Text style={styles.iconMenu}>♙</Text>
          <Text style={styles.chuMenu}>Cá nhân</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  manHinh: {
    flex: 1,
    backgroundColor: MAU.nen,
  },

  khuVucCuon: {
    flex: 1,
  },

  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  logo: {
    color: MAU.trang,
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 2,
  },

  phuDe: {
    color: MAU.chuPhu,
    fontSize: 8,
    letterSpacing: 1.5,
    marginTop: 5,
  },

  gioHang: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: MAU.the,
    borderWidth: 1,
    borderColor: MAU.vien,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconGio: {
    color: MAU.vang,
    fontSize: 21,
  },

  chamGio: {
    position: 'absolute',
    top: -5,
    right: -5,
    minWidth: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: MAU.vang,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: MAU.nen,
  },

  soLuongGio: {
    color: MAU.nen,
    fontSize: 9,
    fontWeight: '900',
  },

  banner: {
    marginHorizontal: 18,
    marginTop: 8,
    padding: 22,
    borderRadius: 21,
    backgroundColor: MAU.theNhat,
    overflow: 'hidden',
  },

  nhanBanner: {
    alignSelf: 'flex-start',
    backgroundColor: '#403729',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },

  chuNhanBanner: {
    color: MAU.vang,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  tieuDeBanner: {
    color: MAU.trang,
    fontSize: 27,
    fontWeight: '900',
    lineHeight: 36,
    marginTop: 15,
  },

  chuVang: {
    color: MAU.vang,
  },

  moTaBanner: {
    color: MAU.chuPhu,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 10,
    maxWidth: 260,
  },

  duongTrangTri: {
    width: 55,
    height: 3,
    borderRadius: 3,
    backgroundColor: MAU.vang,
    marginTop: 18,
  },

  khuDanhMuc: {
    marginTop: 21,
  },

  tieuDeDanhMuc: {
    color: MAU.chuPhu,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginHorizontal: 20,
    marginBottom: 8,
  },

  tieuDeDanhSach: {
    marginHorizontal: 20,
    marginTop: 19,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  tieuDeMuc: {
    color: MAU.trang,
    fontSize: 17,
    fontWeight: '800',
  },

  soLuong: {
    color: MAU.chuMo,
    fontSize: 8,
    letterSpacing: 1,
    marginTop: 5,
  },

  nhanSapXep: {
    color: MAU.vang,
    fontSize: 9,
    fontWeight: '800',
  },

  danhSach: {
    paddingHorizontal: 12,
    paddingBottom: 25,
  },

  hangSanPham: {
    justifyContent: 'space-between',
  },

  khongCoSanPham: {
    color: MAU.chuPhu,
    textAlign: 'center',
    marginTop: 35,
    fontSize: 13,
  },

  thanhDuoi: {
    height: 67,
    backgroundColor: MAU.the,
    borderTopWidth: 1,
    borderTopColor: MAU.vien,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  mucMenu: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconMenu: {
    color: MAU.chuPhu,
    fontSize: 19,
  },

  chuMenu: {
    color: MAU.chuPhu,
    fontSize: 9,
    marginTop: 4,
  },

  mucMenuDangChon: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconMenuDangChon: {
    color: MAU.vang,
    fontSize: 20,
  },

  chuMenuDangChon: {
    color: MAU.vang,
    fontSize: 9,
    fontWeight: '800',
    marginTop: 4,
  },
});