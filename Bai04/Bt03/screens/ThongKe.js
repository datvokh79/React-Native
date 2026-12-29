
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import Svg, {
  Circle,
} from 'react-native-svg';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import mauSac from '../utils/mauSac';

import {
  layThongKeTongQuan,
  layThongKeHocLuc,
  layDiemTrungBinhTheoLop,
} from '../database/thongKeDB';

import BangDiem from '../components/BangDiem';

const mauHocLuc = {
  Giỏi: mauSac.xanhLa,
  Khá: mauSac.xanhDuong,
  'Trung bình': mauSac.canhBao,
  Yếu: mauSac.loi,
};

function BieuDoTron({ duLieu }) {
  const tong = duLieu.reduce(
    (sum, item) => sum + Number(item.soLuong),
    0
  );

  const banKinh = 62;
  const chuVi = 2 * Math.PI * banKinh;

  if (tong === 0) {
    return (
      <View style={styles.bieuDoRong}>
        <Text style={styles.chuPhu}>Chưa có dữ liệu sinh viên.</Text>
      </View>
    );
  }

  let daVe = 0;

  return (
    <View style={styles.bieuDoTron}>
      <Svg width={160} height={160} viewBox="0 0 160 160">
        <Circle
          cx="80"
          cy="80"
          r={banKinh}
          stroke="#E7EDF4"
          strokeWidth="19"
          fill="none"
        />

        {duLieu.map((item, index) => {
          const soLuong = Number(item.soLuong);
          const tiLe = soLuong / tong;
          const doDai = tiLe * chuVi;
          const doLech = daVe;
          daVe += doDai;

          return (
            <Circle
              key={item.hocLuc}
              cx="80"
              cy="80"
              r={banKinh}
              fill="none"
              stroke={mauHocLuc[item.hocLuc] || mauSac.chuPhu}
              strokeWidth="19"
              strokeDasharray={`${doDai} ${chuVi - doDai}`}
              strokeDashoffset={-doLech}
              rotation="-90"
              origin="80, 80"
            />
          );
        })}

        <Circle
          cx="80"
          cy="80"
          r="46"
          fill={mauSac.trang}
        />
      </Svg>

      <View style={styles.chuGiuaBieuDo}>
        <Text style={styles.soGiua}>{tong}</Text>
        <Text style={styles.nhanGiua}>Sinh viên</Text>
      </View>
    </View>
  );
}

export default function ThongKe() {
  const [tongQuan, setTongQuan] = useState(null);
  const [hocLuc, setHocLuc] = useState([]);
  const [diemTheoLop, setDiemTheoLop] = useState([]);
  const [dangTai, setDangTai] = useState(true);
  const [loi, setLoi] = useState('');

  const taiDuLieu = async () => {
    try {
      setDangTai(true);
      setLoi('');

      const [tong, hocLucData, diemData] = await Promise.all([
        layThongKeTongQuan(),
        layThongKeHocLuc(),
        layDiemTrungBinhTheoLop(),
      ]);

      setTongQuan(tong);
      setHocLuc(hocLucData);
      setDiemTheoLop(diemData);
    } catch (error) {
      setLoi(error.message || 'Không thể tải dữ liệu thống kê.');
    } finally {
      setDangTai(false);
    }
  };

  useEffect(() => {
    taiDuLieu();
  }, []);

  if (dangTai) {
    return (
      <View style={styles.trangThai}>
        <ActivityIndicator size="large" color={mauSac.xanhNgoc} />
        <Text style={styles.chuPhu}>Đang tổng hợp dữ liệu...</Text>
      </View>
    );
  }

  if (loi) {
    return (
      <View style={styles.trangThai}>
        <Text style={styles.chuLoi}>{loi}</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.noiDung}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.dauTrang}>
        <Text style={styles.tieuDe}>Thống kê</Text>
        <Text style={styles.moTa}>
          Tổng hợp kết quả học tập
        </Text>
      </View>

      <View style={styles.nhomTongQuan}>
        <View style={styles.theTongQuan}>
          <MaterialCommunityIcons
            name="account-group-outline"
            size={23}
            color={mauSac.xanhNgoc}
          />
          <Text style={styles.soTongQuan}>
            {tongQuan?.tongSinhVien || 0}
          </Text>
          <Text style={styles.nhanTongQuan}>Sinh viên</Text>
        </View>

        <View style={styles.theTongQuan}>
          <MaterialCommunityIcons
            name="google-classroom"
            size={23}
            color={mauSac.xanhDuong}
          />
          <Text style={styles.soTongQuan}>
            {tongQuan?.tongLop || 0}
          </Text>
          <Text style={styles.nhanTongQuan}>Lớp học</Text>
        </View>

        <View style={styles.theTongQuan}>
          <MaterialCommunityIcons
            name="star-outline"
            size={23}
            color={mauSac.canhBao}
          />
          <Text style={styles.soTongQuan}>
            {Number(tongQuan?.diemTrungBinh || 0).toFixed(2)}
          </Text>
          <Text style={styles.nhanTongQuan}>Điểm TB</Text>
        </View>
      </View>

      <View style={styles.theBieuDo}>
        <Text style={styles.tieuDeThe}>Phân loại học lực</Text>
        <Text style={styles.moTaThe}>
          Số lượng sinh viên theo từng mức điểm
        </Text>

        <BieuDoTron duLieu={hocLuc} />

        <View style={styles.chuThich}>
          {['Giỏi', 'Khá', 'Trung bình', 'Yếu'].map((ten) => {
            const item = hocLuc.find((x) => x.hocLuc === ten);
            const soLuong = Number(item?.soLuong || 0);

            return (
              <View style={styles.motChuThich} key={ten}>
                <View
                  style={[
                    styles.chamMau,
                    { backgroundColor: mauHocLuc[ten] },
                  ]}
                />
                <Text style={styles.tenHocLuc}>{ten}</Text>
                <Text style={styles.soHocLuc}>{soLuong}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.theBieuDo}>
        <Text style={styles.tieuDeThe}>Điểm trung bình theo lớp</Text>
        <Text style={styles.moTaThe}>
          So sánh kết quả học tập giữa các lớp
        </Text>

        <BangDiem duLieu={diemTheoLop} />
      </View>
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
  dauTrang: {
    paddingTop: 20,
    paddingBottom: 17,
  },
  tieuDe: {
    fontSize: 23,
    fontWeight: '900',
    color: mauSac.navy,
  },
  moTa: {
    fontSize: 11,
    color: mauSac.chuPhu,
    marginTop: 5,
  },
  nhomTongQuan: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 15,
  },
  theTongQuan: {
    flex: 1,
    backgroundColor: mauSac.trang,
    borderRadius: 15,
    padding: 12,
    borderWidth: 1,
    borderColor: mauSac.vien,
  },
  soTongQuan: {
    fontSize: 20,
    color: mauSac.navy,
    fontWeight: '900',
    marginTop: 9,
  },
  nhanTongQuan: {
    fontSize: 10,
    color: mauSac.chuPhu,
    marginTop: 3,
  },
  theBieuDo: {
    backgroundColor: mauSac.trang,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: mauSac.vien,
    padding: 16,
    marginBottom: 15,
  },
  tieuDeThe: {
    fontSize: 15,
    color: mauSac.navy,
    fontWeight: '900',
  },
  moTaThe: {
    fontSize: 10,
    color: mauSac.chuPhu,
    marginTop: 5,
  },
  bieuDoTron: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 15,
  },
  chuGiuaBieuDo: {
    position: 'absolute',
    alignItems: 'center',
  },
  soGiua: {
    fontSize: 24,
    color: mauSac.navy,
    fontWeight: '900',
  },
  nhanGiua: {
    fontSize: 10,
    color: mauSac.chuPhu,
  },
  chuThich: {
    gap: 11,
  },
  motChuThich: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chamMau: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 9,
  },
  tenHocLuc: {
    flex: 1,
    fontSize: 11,
    color: mauSac.chuChinh,
  },
  soHocLuc: {
    fontSize: 11,
    color: mauSac.navy,
    fontWeight: '800',
  },
  bieuDoRong: {
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trangThai: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: mauSac.nen,
  },
  chuPhu: {
    fontSize: 11,
    color: mauSac.chuPhu,
  },
  chuLoi: {
    fontSize: 12,
    color: mauSac.loi,
    textAlign: 'center',
    padding: 20,
  },
});
