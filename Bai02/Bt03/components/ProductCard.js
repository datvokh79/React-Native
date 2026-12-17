import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { MAU } from '../styles/mauSac';

export default function ProductCard({ sanPham, onThemVaoGio }) {
  const dinhDangGia = (gia) => {
    return gia.toLocaleString('vi-VN') + ' ₫';
  };

  return (
    <View style={styles.the}>
      <View style={styles.khungAnh}>
        {sanPham.hinhAnh ? (
          <Image
            source={sanPham.hinhAnh}
            style={styles.hinhAnh}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.hinhAnhTrong}>
            <Text style={styles.chuAnhTrong}>CHƯA CÓ HÌNH ẢNH</Text>
          </View>
        )}

        {sanPham.noiBat && (
          <View style={styles.nhanNoiBat}>
            <Text style={styles.chuNhan}>★ NỔI BẬT</Text>
          </View>
        )}

        <View style={styles.nhanDanhMuc}>
          <Text style={styles.chuDanhMuc}>
            {sanPham.danhMuc}
          </Text>
        </View>
      </View>

      <View style={styles.noiDung}>
        <Text style={styles.maSanPham}>
          MÃ SP · {sanPham.id}
        </Text>

        <Text style={styles.tenSanPham} numberOfLines={2}>
          {sanPham.ten}
        </Text>

        <Text style={styles.moTa} numberOfLines={2}>
          {sanPham.moTa}
        </Text>

        <View style={styles.duongKe} />

        <View style={styles.chanThe}>
          <View style={styles.khuGia}>
            <Text style={styles.nhanGia}>GIÁ BÁN</Text>
            <Text style={styles.gia}>
              {dinhDangGia(sanPham.gia)}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.nutThem}
            onPress={() => onThemVaoGio(sanPham)}
            activeOpacity={0.75}
          >
            <Text style={styles.chuNut}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  the: {
    flex: 1,
    backgroundColor: MAU.the,
    borderRadius: 17,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: MAU.vien,
    margin: 6,
  },

  khungAnh: {
    height: 145,
    backgroundColor: MAU.theNhat,
    position: 'relative',
  },

  hinhAnh: {
    width: '100%',
    height: '100%',
  },

  nhanNoiBat: {
    position: 'absolute',
    top: 9,
    left: 9,
    backgroundColor: MAU.vang,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 6,
  },

  chuNhan: {
    color: MAU.nen,
    fontSize: 9,
    fontWeight: '900',
  },

  nhanDanhMuc: {
    position: 'absolute',
    bottom: 9,
    right: 9,
    backgroundColor: 'rgba(17,19,21,0.85)',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
  },

  chuDanhMuc: {
    color: MAU.trang,
    fontSize: 9,
    fontWeight: '600',
  },

  noiDung: {
    padding: 12,
  },

  maSanPham: {
    color: MAU.chuMo,
    fontSize: 9,
    letterSpacing: 1,
  },

  tenSanPham: {
    color: MAU.trang,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 7,
    minHeight: 38,
    lineHeight: 19,
  },

  moTa: {
    color: MAU.chuPhu,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
    minHeight: 32,
  },

  duongKe: {
    height: 1,
    backgroundColor: MAU.vien,
    marginTop: 12,
    marginBottom: 10,
  },

  chanThe: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  khuGia: {
    flex: 1,
  },

  nhanGia: {
    color: MAU.chuMo,
    fontSize: 8,
    letterSpacing: 1,
  },

  gia: {
    color: MAU.vang,
    fontSize: 13,
    fontWeight: '900',
    marginTop: 4,
  },

  nutThem: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: MAU.vang,
    alignItems: 'center',
    justifyContent: 'center',
  },

  chuNut: {
    color: MAU.nen,
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: -2,
  },
});