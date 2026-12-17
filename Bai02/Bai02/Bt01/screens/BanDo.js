
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';

import { MAU, BO_GOC } from '../styles/mauSac';

const DIA_DIEM = [
  {
    id: '1',
    ten: 'Tháp Trầm Hương',
    khuVuc: 'Quảng trường 2/4',
    icon: '🏛️',
    mau: MAU.doNhat,
  },
  {
    id: '2',
    ten: 'Bãi biển Nha Trang',
    khuVuc: 'Đường Trần Phú',
    icon: '🏖️',
    mau: MAU.bienNhat,
  },
  {
    id: '3',
    ten: 'Nhà thờ Đá',
    khuVuc: 'Thái Nguyên',
    icon: '⛪',
    mau: MAU.vangNhat,
  },
];

export default function BanDo() {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Tiêu đề */}
      <View style={styles.dauTrang}>
        <Text style={styles.nhan}>KHÁM PHÁ THÀNH PHỐ</Text>
        <Text style={styles.tieuDe}>Bản đồ Nha Trang</Text>
        <Text style={styles.moTa}>
          Tìm một nơi thú vị và bắt đầu hành trình của bạn.
        </Text>
      </View>

      {/* Thanh tìm kiếm */}
      <View style={styles.thanhTimKiem}>
        <Text style={styles.iconTim}>⌕</Text>
        <TextInput
          style={styles.oTimKiem}
          placeholder="Tìm địa điểm bạn muốn đến..."
          placeholderTextColor={MAU.chuPhu}
        />
      </View>

      {/* Bộ lọc */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.boLoc}
      >
        <View style={[styles.nutLoc, styles.nutLocChon]}>
          <Text style={styles.chuLocChon}>Tất cả</Text>
        </View>
        <View style={styles.nutLoc}>
          <Text style={styles.chuLoc}>🏖️ Biển</Text>
        </View>
        <View style={styles.nutLoc}>
          <Text style={styles.chuLoc}>🍜 Ẩm thực</Text>
        </View>
        <View style={styles.nutLoc}>
          <Text style={styles.chuLoc}>📸 Check-in</Text>
        </View>
      </ScrollView>

      {/* Bản đồ minh họa */}
      <View style={styles.khuVucBanDo}>
        <View style={styles.dauBanDo}>
          <View>
            <Text style={styles.nhanBanDo}>VỊ TRÍ KHÁM PHÁ</Text>
            <Text style={styles.tenBanDo}>NHA TRANG</Text>
          </View>
          <View style={styles.nhanBien}>
            <Text style={styles.chuNhanBien}>THÀNH PHỐ BIỂN</Text>
          </View>
        </View>

        <View style={styles.banDo}>
          {/* Những đường phố minh họa */}
          <View style={styles.duongPho1} />
          <View style={styles.duongPho2} />
          <View style={styles.duongPho3} />
          <View style={styles.duongPho4} />

          {/* Khu vực biển */}
          <View style={styles.vungBien}>
            <Text style={styles.chuVungBien}>BIỂN ĐÔNG</Text>
            <Text style={styles.song}>〰 〰 〰</Text>
          </View>

          {/* Các điểm ghim */}
          <View style={[styles.ghim, { top: '22%', left: '25%' }]}>
            <Text style={styles.ghimChu}>🏛️</Text>
          </View>

          <View style={[styles.ghim, { top: '48%', left: '52%' }]}>
            <Text style={styles.ghimChu}>📍</Text>
          </View>

          <View style={[styles.ghim, { top: '68%', left: '30%' }]}>
            <Text style={styles.ghimChu}>⛪</Text>
          </View>

          <View style={styles.chamViTri}>
            <View style={styles.chamNgoai}>
              <View style={styles.chamTrong} />
            </View>
            <Text style={styles.chuViTri}>NHA TRANG</Text>
          </View>

          <View style={styles.chuDuong}>
            <Text style={styles.tenDuong}>TRẦN PHÚ</Text>
          </View>
        </View>

        <View style={styles.ghiChuBanDo}>
          <View style={styles.chamDo} />
          <Text style={styles.chuGhiChu}>Điểm tham quan</Text>
          <View style={styles.chamXanh} />
          <Text style={styles.chuGhiChu}>Khu vực biển</Text>
        </View>
      </View>

      {/* Danh sách địa điểm */}
      <View style={styles.danhSach}>
        <View style={styles.hangTieuDe}>
          <View>
            <Text style={styles.tieuDeDanhSach}>Địa điểm quanh đây</Text>
            <Text style={styles.phuDeDanhSach}>
              Những nơi không nên bỏ lỡ
            </Text>
          </View>
          <Text style={styles.soLuong}>03 ĐIỂM</Text>
        </View>

        {DIA_DIEM.map((item, index) => (
          <Pressable
            key={item.id}
            style={({ pressed }) => [
              styles.theDiaDiem,
              pressed && { opacity: 0.7 },
            ]}
          >
            <View style={[styles.iconDiaDiem, { backgroundColor: item.mau }]}>
              <Text style={styles.bieuTuong}>{item.icon}</Text>
            </View>

            <View style={styles.thongTinDiaDiem}>
              <Text style={styles.tenDiaDiem}>{item.ten}</Text>
              <Text style={styles.khuVuc}>{item.khuVuc}</Text>
            </View>

            <Text style={styles.soThuTu}>0{index + 1}</Text>
            <Text style={styles.muiTen}>›</Text>
          </Pressable>
        ))}
      </View>

      {/* Chân trang */}
      <View style={styles.chanTrang}>
        <Text style={styles.iconChanTrang}>🌊</Text>
        <Text style={styles.chuChanTrang}>
          Một thành phố, ngàn điều để khám phá.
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
    paddingTop: 27,
  },

  nhan: {
    color: MAU.do,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  tieuDe: {
    color: MAU.chu,
    fontSize: 27,
    fontWeight: '900',
    marginTop: 8,
  },

  moTa: {
    color: MAU.chuPhu,
    fontSize: 12,
    marginTop: 7,
    lineHeight: 19,
  },

  thanhTimKiem: {
    height: 48,
    marginHorizontal: 22,
    marginTop: 20,
    paddingHorizontal: 14,
    backgroundColor: MAU.trang,
    borderRadius: BO_GOC.vua,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconTim: {
    color: MAU.bien,
    fontSize: 27,
    marginRight: 9,
  },

  oTimKiem: {
    flex: 1,
    color: MAU.chu,
    fontSize: 12,
  },

  boLoc: {
    marginTop: 15,
    marginLeft: 22,
    flexGrow: 0,
  },

  nutLoc: {
    backgroundColor: MAU.trang,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 20,
    marginRight: 8,
  },

  nutLocChon: {
    backgroundColor: MAU.bien,
  },

  chuLoc: {
    color: MAU.chuPhu,
    fontSize: 11,
    fontWeight: '700',
  },

  chuLocChon: {
    color: MAU.trang,
    fontSize: 11,
    fontWeight: '800',
  },

  khuVucBanDo: {
    marginHorizontal: 22,
    marginTop: 22,
    padding: 12,
    backgroundColor: MAU.trang,
    borderRadius: BO_GOC.lon,
  },

  dauBanDo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    paddingBottom: 12,
  },

  nhanBanDo: {
    color: MAU.chuPhu,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },

  tenBanDo: {
    color: MAU.bienDam,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 4,
  },

  nhanBien: {
    backgroundColor: MAU.vangNhat,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 20,
  },

  chuNhanBien: {
    color: '#9A6B00',
    fontSize: 8,
    fontWeight: '900',
  },

  banDo: {
    height: 260,
    borderRadius: BO_GOC.vua,
    backgroundColor: '#E8EEDC',
    overflow: 'hidden',
    position: 'relative',
  },

  duongPho1: {
    position: 'absolute',
    width: '130%',
    height: 13,
    backgroundColor: '#FFFFFF',
    top: '32%',
    left: '-10%',
    transform: [{ rotate: '-17deg' }],
  },

  duongPho2: {
    position: 'absolute',
    width: '130%',
    height: 10,
    backgroundColor: '#FFFFFF',
    top: '65%',
    left: '-10%',
    transform: [{ rotate: '15deg' }],
  },

  duongPho3: {
    position: 'absolute',
    width: 10,
    height: '120%',
    backgroundColor: '#FFFFFF',
    left: '43%',
    top: '-10%',
    transform: [{ rotate: '13deg' }],
  },

  duongPho4: {
    position: 'absolute',
    width: 7,
    height: '120%',
    backgroundColor: '#FFFFFF',
    left: '72%',
    top: '-10%',
    transform: [{ rotate: '-12deg' }],
  },

  vungBien: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: '23%',
    height: '100%',
    backgroundColor: '#B8E5F0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  chuVungBien: {
    color: MAU.bienDam,
    fontSize: 8,
    fontWeight: '900',
    transform: [{ rotate: '90deg' }],
    letterSpacing: 2,
  },

  song: {
    position: 'absolute',
    color: MAU.bien,
    fontSize: 12,
    bottom: 30,
    transform: [{ rotate: '90deg' }],
  },

  ghim: {
    position: 'absolute',
    width: 37,
    height: 37,
    backgroundColor: MAU.trang,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: MAU.do,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  ghimChu: {
    fontSize: 17,
  },

  chamViTri: {
    position: 'absolute',
    top: '43%',
    left: '12%',
    alignItems: 'center',
  },

  chamNgoai: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: '#D9273240',
    alignItems: 'center',
    justifyContent: 'center',
  },

  chamTrong: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: MAU.do,
    borderWidth: 2,
    borderColor: MAU.trang,
  },

  chuViTri: {
    color: MAU.do,
    fontSize: 7,
    fontWeight: '900',
    marginTop: 3,
  },

  chuDuong: {
    position: 'absolute',
    top: '34%',
    left: '28%',
    transform: [{ rotate: '-17deg' }],
  },

  tenDuong: {
    color: '#8A9A7D',
    fontSize: 7,
    fontWeight: '900',
  },

  ghiChuBanDo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    paddingHorizontal: 5,
  },

  chamDo: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: MAU.do,
  },

  chamXanh: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#8CCDDD',
    marginLeft: 18,
  },

  chuGhiChu: {
    color: MAU.chuPhu,
    fontSize: 9,
    marginLeft: 5,
  },

  danhSach: {
    marginHorizontal: 22,
    marginTop: 26,
  },

  hangTieuDe: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  tieuDeDanhSach: {
    color: MAU.chu,
    fontSize: 18,
    fontWeight: '900',
  },

  phuDeDanhSach: {
    color: MAU.chuPhu,
    fontSize: 10,
    marginTop: 4,
  },

  soLuong: {
    color: MAU.do,
    fontSize: 9,
    fontWeight: '900',
  },

  theDiaDiem: {
    backgroundColor: MAU.trang,
    padding: 11,
    borderRadius: BO_GOC.vua,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  iconDiaDiem: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bieuTuong: {
    fontSize: 21,
  },

  thongTinDiaDiem: {
    flex: 1,
    marginLeft: 12,
  },

  tenDiaDiem: {
    color: MAU.chu,
    fontSize: 12,
    fontWeight: '900',
  },

  khuVuc: {
    color: MAU.chuPhu,
    fontSize: 10,
    marginTop: 5,
  },

  soThuTu: {
    color: MAU.bien,
    fontSize: 10,
    fontWeight: '900',
    marginRight: 8,
  },

  muiTen: {
    color: MAU.chuPhu,
    fontSize: 23,
  },

  chanTrang: {
    alignItems: 'center',
    paddingVertical: 25,
  },

  iconChanTrang: {
    fontSize: 24,
  },

  chuChanTrang: {
    color: MAU.chuPhu,
    fontSize: 10,
    marginTop: 7,
  },
});
