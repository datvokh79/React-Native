
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import mauSac from '../utils/mauSac';
import { layThongKeTongQuan } from '../database/thongKeDB';

function TheSoLieu({ icon, nhan, giaTri, mau }) {
  return (
    <View style={styles.theSoLieu}>
      <View style={[styles.iconSoLieu, { backgroundColor: `${mau}20` }]}>
        <MaterialCommunityIcons name={icon} size={23} color={mau} />
      </View>

      <Text style={styles.giaTri}>{giaTri}</Text>
      <Text style={styles.nhan}>{nhan}</Text>
    </View>
  );
}

function NutTruyCap({ icon, tieuDe, moTa, onPress }) {
  return (
    <TouchableOpacity
      style={styles.nutTruyCap}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.iconTruyCap}>
        <MaterialCommunityIcons
          name={icon}
          size={23}
          color={mauSac.xanhNgoc}
        />
      </View>

      <View style={styles.noiDungTruyCap}>
        <Text style={styles.tieuDeTruyCap}>{tieuDe}</Text>
        <Text style={styles.moTaTruyCap}>{moTa}</Text>
      </View>

      <MaterialCommunityIcons
        name="chevron-right"
        size={22}
        color={mauSac.chuPhu}
      />
    </TouchableOpacity>
  );
}

export default function TongQuan({ onChuyenManHinh }) {
  const [duLieu, setDuLieu] = useState(null);
  const [dangTai, setDangTai] = useState(true);
  const [loi, setLoi] = useState('');

  useEffect(() => {
    async function taiThongKe() {
      try {
        const ketQua = await layThongKeTongQuan();
        setDuLieu(ketQua);
      } catch (error) {
        setLoi(error.message || 'Không thể tải dữ liệu.');
      } finally {
        setDangTai(false);
      }
    }

    taiThongKe();
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.noiDung}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.loiChao}>
        <View>
          <Text style={styles.nhanChao}>XIN CHÀO, ĐẠT!</Text>
          <Text style={styles.tieuDe}>Tổng quan hệ thống</Text>
          <Text style={styles.moTa}>Quản lý học tập một cách hiệu quả.</Text>
        </View>

        <View style={styles.logo}>
          <MaterialCommunityIcons
            name="school-outline"
            size={26}
            color={mauSac.xanhNgoc}
          />
        </View>
      </View>

      <View style={styles.banner}>
        <Text style={styles.nhanBanner}>CLASSROOM DESK</Text>
        <Text style={styles.tieuDeBanner}>
          Không gian quản lý sinh viên
        </Text>
        <Text style={styles.moTaBanner}>
          Theo dõi lớp học và kết quả học tập tại một nơi.
        </Text>

        <MaterialCommunityIcons
          name="school"
          size={90}
          color="#FFFFFF20"
          style={styles.hinhBanner}
        />
      </View>

      <View style={styles.hangTieuDe}>
        <Text style={styles.tieuDeMuc}>Dữ liệu tổng quan</Text>
        <MaterialCommunityIcons
          name="chart-box-outline"
          size={20}
          color={mauSac.xanhNgoc}
        />
      </View>

      {dangTai ? (
        <View style={styles.trangThai}>
          <ActivityIndicator color={mauSac.xanhNgoc} />
          <Text style={styles.moTa}>Đang tải số liệu...</Text>
        </View>
      ) : loi ? (
        <Text style={styles.loi}>{loi}</Text>
      ) : (
        <>
          <View style={styles.luoiSoLieu}>
            <TheSoLieu
              icon="account-group-outline"
              nhan="Sinh viên"
              giaTri={duLieu?.tongSinhVien || 0}
              mau={mauSac.xanhDuong}
            />

            <TheSoLieu
              icon="google-classroom"
              nhan="Lớp học"
              giaTri={duLieu?.tongLop || 0}
              mau={mauSac.xanhNgoc}
            />

            <TheSoLieu
              icon="star-outline"
              nhan="Điểm trung bình"
              giaTri={Number(duLieu?.diemTrungBinh || 0).toFixed(2)}
              mau={mauSac.canhBao}
            />
          </View>
        </>
      )}

      <View style={styles.hangTieuDe}>
        <Text style={styles.tieuDeMuc}>Truy cập nhanh</Text>
      </View>

      <View style={styles.nhomTruyCap}>
        <NutTruyCap
          icon="google-classroom"
          tieuDe="Quản lý lớp học"
          moTa="Thêm, sửa và xóa lớp học"
          onPress={() => onChuyenManHinh('lophoc')}
        />

        <NutTruyCap
          icon="account-multiple-outline"
          tieuDe="Quản lý sinh viên"
          moTa="Hồ sơ và kết quả học tập"
          onPress={() => onChuyenManHinh('sinhvien')}
        />

        <NutTruyCap
          icon="chart-donut"
          tieuDe="Thống kê học tập"
          moTa="Biểu đồ và phân loại học lực"
          onPress={() => onChuyenManHinh('thongke')}
        />
      </View>

      <Text style={styles.chanTrang}>
        CLASSROOM DESK · STUDENT MANAGER
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mauSac.nen,
  },
  noiDung: {
    paddingHorizontal: 17,
    paddingBottom: 30,
  },
  loiChao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 20,
    paddingBottom: 18,
  },
  nhanChao: {
    fontSize: 9,
    color: mauSac.xanhNgoc,
    fontWeight: '900',
    letterSpacing: 1,
  },
  tieuDe: {
    fontSize: 21,
    fontWeight: '900',
    color: mauSac.navy,
    marginTop: 5,
  },
  moTa: {
    fontSize: 10,
    color: mauSac.chuPhu,
    marginTop: 5,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: mauSac.trang,
    alignItems: 'center',
    justifyContent: 'center',
  },
  banner: {
    backgroundColor: mauSac.navy,
    borderRadius: 20,
    padding: 20,
    overflow: 'hidden',
    minHeight: 155,
    justifyContent: 'center',
  },
  nhanBanner: {
    color: mauSac.xanhNgoc,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  tieuDeBanner: {
    fontSize: 18,
    color: mauSac.trang,
    fontWeight: '900',
    marginTop: 9,
    maxWidth: '75%',
  },
  moTaBanner: {
    fontSize: 10,
    color: '#C4D3E2',
    marginTop: 7,
    maxWidth: '75%',
    lineHeight: 16,
  },
  hinhBanner: {
    position: 'absolute',
    right: 5,
    bottom: 4,
  },
  hangTieuDe: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
    marginBottom: 12,
  },
  tieuDeMuc: {
    fontSize: 14,
    color: mauSac.navy,
    fontWeight: '900',
  },
  luoiSoLieu: {
    flexDirection: 'row',
    gap: 9,
  },
  theSoLieu: {
    flex: 1,
    minHeight: 125,
    backgroundColor: mauSac.trang,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: mauSac.vien,
    padding: 11,
  },
  iconSoLieu: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  giaTri: {
    fontSize: 21,
    fontWeight: '900',
    color: mauSac.navy,
    marginTop: 10,
  },
  nhan: {
    fontSize: 9,
    color: mauSac.chuPhu,
    marginTop: 4,
  },
  trangThai: {
    minHeight: 90,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  loi: {
    color: mauSac.loi,
    fontSize: 11,
  },
  nhomTruyCap: {
    backgroundColor: mauSac.trang,
    borderRadius: 18,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: mauSac.vien,
  },
  nutTruyCap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: mauSac.vien,
  },
  iconTruyCap: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: mauSac.xanhNgocNhat,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noiDungTruyCap: {
    flex: 1,
    marginLeft: 12,
  },
  tieuDeTruyCap: {
    fontSize: 12,
    fontWeight: '800',
    color: mauSac.chuChinh,
  },
  moTaTruyCap: {
    fontSize: 10,
    color: mauSac.chuPhu,
    marginTop: 4,
  },
  chanTrang: {
    textAlign: 'center',
    color: mauSac.chuPhu,
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 25,
  },
});
