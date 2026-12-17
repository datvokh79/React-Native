import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { MAU, BO_GOC, KHOANG_CACH } from '../styles/mauSac';

const lichTuan = [
  { thu: 'T2', ngay: '14', id: 'T2' },
  { thu: 'T3', ngay: '15', id: 'T3' },
  { thu: 'T4', ngay: '16', id: 'T4' },
  { thu: 'T5', ngay: '17', id: 'T5' },
  { thu: 'T6', ngay: '18', id: 'T6' },
  { thu: 'T7', ngay: '19', id: 'T7' },
  { thu: 'CN', ngay: '20', id: 'CN' },
];

const danhSachLich = [
  {
    id: '01',
    gio: '07:00',
    ketThuc: '09:30',
    mon: 'React Native',
    phong: 'Phòng A203',
    thu: 'T2',
    mau: '#F2DFD0',
  },
  {
    id: '02',
    gio: '09:45',
    ketThuc: '11:15',
    mon: 'Node.js',
    phong: 'Phòng B102',
    thu: 'T2',
    mau: '#E6EBDD',
  },
  {
    id: '03',
    gio: '13:30',
    ketThuc: '16:00',
    mon: 'Lập trình Web',
    phong: 'Phòng máy C301',
    thu: 'T3',
    mau: '#F2DFD0',
  },
  {
    id: '04',
    gio: '07:00',
    ketThuc: '09:30',
    mon: 'Mạng máy tính',
    phong: 'Phòng A105',
    thu: 'T4',
    mau: '#E6EBDD',
  },
  {
    id: '05',
    gio: '13:30',
    ketThuc: '16:00',
    mon: 'Lập trình Python',
    phong: 'Phòng máy C302',
    thu: 'T5',
    mau: '#F2DFD0',
  },
  {
    id: '06',
    gio: '07:00',
    ketThuc: '09:30',
    mon: 'Phân tích thiết kế hệ thống',
    phong: 'Phòng B201',
    thu: 'T6',
    mau: '#E6EBDD',
  },
];

export default function LichHoc() {
  const [ngayChon, setNgayChon] = useState('T2');

  const lichTrongNgay = danhSachLich.filter(
    item => item.thu === ngayChon
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.noiDung}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.nhan}>KẾ HOẠCH HỌC TẬP</Text>
      <Text style={styles.tieuDe}>Lịch học</Text>
      <Text style={styles.moTa}>
        Sắp xếp thời gian, làm chủ hành trình học tập.
      </Text>

      <View style={styles.thang}>
        <View>
          <Text style={styles.tenThang}>Tháng 12</Text>
          <Text style={styles.nam}>NĂM 2026</Text>
        </View>

        <Text style={styles.kyHieu}>LỊCH TUẦN</Text>
      </View>

      <View style={styles.lichNgay}>
        {lichTuan.map(item => {
          const duocChon = ngayChon === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.ngay,
                duocChon && styles.ngayDuocChon,
              ]}
              onPress={() => setNgayChon(item.id)}
            >
              <Text
                style={[
                  styles.thu,
                  duocChon && styles.chuTrang,
                ]}
              >
                {item.thu}
              </Text>

              <Text
                style={[
                  styles.soNgay,
                  duocChon && styles.chuTrang,
                ]}
              >
                {item.ngay}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.hangTieuDe}>
        <Text style={styles.tieuDeDanhSach}>
          Lịch trong ngày
        </Text>

        <Text style={styles.dem}>
          {lichTrongNgay.length} BUỔI
        </Text>
      </View>

      {lichTrongNgay.length > 0 ? (
        lichTrongNgay.map(item => (
          <View key={item.id} style={styles.theLich}>
            <View style={styles.cotGio}>
              <Text style={styles.gio}>{item.gio}</Text>
              <Text style={styles.gioKetThuc}>
                {item.ketThuc}
              </Text>
              <View style={styles.duongThoiGian} />
            </View>

            <View style={styles.thongTinLich}>
              <View
                style={[
                  styles.vachMau,
                  { backgroundColor: item.mau },
                ]}
              />

              <View style={styles.noiDungLich}>
                <Text style={styles.tenMon}>
                  {item.mon}
                </Text>

                <Text style={styles.phong}>
                  ◉ {item.phong}
                </Text>
              </View>
            </View>
          </View>
        ))
      ) : (
        <View style={styles.ngayTrong}>
          <Text style={styles.iconTrong}>✦</Text>
          <Text style={styles.chuTrong}>
            Chưa có lịch học trong ngày này.
          </Text>
          <Text style={styles.chuTrongNho}>
            Hãy dành thời gian ôn tập và nghỉ ngơi.
          </Text>
        </View>
      )}

      <View style={styles.ghiChu}>
        <Text style={styles.ghiChuIcon}>✎</Text>
        <Text style={styles.ghiChuText}>
          Lịch học minh họa phục vụ thiết kế ứng dụng.
        </Text>
      </View>

      <Text style={styles.chanTrang}>
        CAMPUS NOTE · WEEKLY PLANNER
      </Text>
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

  thang: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 16,
  },

  tenThang: {
    fontSize: 21,
    fontWeight: '800',
    color: MAU.nau,
  },

  nam: {
    fontSize: 10,
    fontWeight: '700',
    color: MAU.nauNhat,
    letterSpacing: 1.5,
    marginTop: 4,
  },

  kyHieu: {
    fontSize: 10,
    fontWeight: '800',
    color: MAU.cam,
  },

  lichNgay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },

  ngay: {
    width: 39,
    height: 66,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: MAU.giay,
    borderWidth: 1,
    borderColor: MAU.vien,
  },

  ngayDuocChon: {
    backgroundColor: MAU.cam,
    borderColor: MAU.cam,
  },

  thu: {
    fontSize: 10,
    fontWeight: '600',
    color: MAU.nauNhat,
  },

  soNgay: {
    fontSize: 15,
    fontWeight: '800',
    color: MAU.nau,
    marginTop: 6,
  },

  chuTrang: {
    color: MAU.trang,
  },

  hangTieuDe: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  tieuDeDanhSach: {
    fontSize: 18,
    fontWeight: '800',
    color: MAU.nau,
  },

  dem: {
    fontSize: 10,
    fontWeight: '800',
    color: MAU.cam,
  },

  theLich: {
    flexDirection: 'row',
    marginBottom: 16,
    minHeight: 90,
  },

  cotGio: {
    width: 65,
    paddingTop: 5,
  },

  gio: {
    fontSize: 13,
    fontWeight: '800',
    color: MAU.nau,
  },

  gioKetThuc: {
    fontSize: 10,
    color: MAU.nauNhat,
    marginTop: 5,
  },

  duongThoiGian: {
    position: 'absolute',
    width: 1,
    height: 38,
    backgroundColor: MAU.vien,
    right: 10,
    top: 40,
  },

  thongTinLich: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: MAU.giay,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: MAU.vien,
    overflow: 'hidden',
  },

  vachMau: {
    width: 5,
  },

  noiDungLich: {
    flex: 1,
    padding: 14,
    justifyContent: 'center',
  },

  tenMon: {
    fontSize: 13,
    fontWeight: '800',
    color: MAU.nau,
  },

  phong: {
    fontSize: 11,
    color: MAU.nauNhat,
    marginTop: 8,
  },

  ngayTrong: {
    alignItems: 'center',
    backgroundColor: MAU.giay,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: MAU.vien,
    padding: 25,
  },

  iconTrong: {
    fontSize: 25,
    color: MAU.cam,
    marginBottom: 10,
  },

  chuTrong: {
    fontSize: 13,
    fontWeight: '700',
    color: MAU.nau,
  },

  chuTrongNho: {
    fontSize: 11,
    color: MAU.nauNhat,
    marginTop: 7,
    textAlign: 'center',
  },

  ghiChu: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: MAU.camNhat,
    padding: 14,
    borderRadius: 12,
    marginTop: 15,
  },

  ghiChuIcon: {
    fontSize: 18,
    color: MAU.cam,
    marginRight: 10,
  },

  ghiChuText: {
    fontSize: 11,
    color: MAU.nau,
    flex: 1,
  },

  chanTrang: {
    textAlign: 'center',
    fontSize: 9,
    letterSpacing: 1.3,
    color: MAU.nauNhat,
    marginTop: 25,
  },
});