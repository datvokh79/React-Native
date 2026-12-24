import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { mau } from '../styles/BangMau';
import { NenHoaVan } from './HoaVan';

function TruongThongTin({ nhan, giaTri }) {
  return (
    <View style={styles.truong}>
      <Text style={styles.nhan}>{nhan}</Text>
      <Text style={styles.giaTri}>
        {giaTri}
      </Text>
    </View>
  );
}

export default function TrangHoSo({
  hoSo,
  suaHoSo,
  xoaHoSo,
  quayVe,
}) {
  const danhSachSoThich = hoSo.soThich
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const chuCai = hoSo.hoTen
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((s) => s[0])
    .join('')
    .toUpperCase();

  return (
    <ScrollView
      style={styles.manHinh}
      contentContainerStyle={styles.noiDung}
    >
      <View style={styles.thanhTren}>
        <TouchableOpacity onPress={quayVe}>
          <Ionicons
            name="book-outline"
            size={25}
            color={mau.vangSang}
          />
        </TouchableOpacity>

        <Text style={styles.tenApp}>
          CAMPUS PASSPORT
        </Text>

        <TouchableOpacity onPress={suaHoSo}>
          <Ionicons
            name="create-outline"
            size={25}
            color={mau.vangSang}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.trangGiay}>
        <NenHoaVan />

        <View style={styles.noiDungGiay}>
          <Text style={styles.dauTrang}>
            HỒ SƠ SINH VIÊN
          </Text>

          <Text style={styles.phuDe}>
            STUDENT IDENTITY
          </Text>

          <View style={styles.keNgang} />

          <View style={styles.thongTin}>
            <View style={styles.chanDung}>
              <Ionicons
                name="person"
                size={54}
                color={mau.navySang}
              />

              <Text style={styles.chuCai}>
                {chuCai}
              </Text>
            </View>

            <View style={styles.cotThongTin}>
              <TruongThongTin
                nhan="Mã sinh viên / ID"
                giaTri={hoSo.maSinhVien}
              />

              <TruongThongTin
                nhan="Họ và tên / Full name"
                giaTri={hoSo.hoTen}
              />

              <TruongThongTin
                nhan="Lớp / Class"
                giaTri={hoSo.lop}
              />
            </View>
          </View>

          <TruongThongTin
            nhan="Email"
            giaTri={hoSo.email}
          />

          <View style={styles.keNgang} />

          <Text style={styles.nhan}>
            Sở thích / Interests
          </Text>

          <View style={styles.nhomSoThich}>
            {danhSachSoThich.map((s, i) => (
              <View
                key={`${s}-${i}`}
                style={styles.theSoThich}
              >
                <Text style={styles.chuSoThich}>
                  {s}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.dauTrangTri}>
            <Ionicons
              name="school-outline"
              size={30}
              color={mau.doXoa}
            />

            <Text style={styles.chuDau}>
              CAMPUS ID
            </Text>
          </View>

          <View style={styles.keNgang} />

          <Text style={styles.maHoSo}>
            CP &lt;&lt; {hoSo.maSinhVien.toUpperCase()}
          </Text>

          <Text style={styles.maHoSo}>
            {hoSo.hoTen.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.nhomNut}>
        <TouchableOpacity
          style={styles.nutSua}
          onPress={suaHoSo}
        >
          <Ionicons
            name="pencil-outline"
            size={19}
            color={mau.navy}
          />

          <Text style={styles.chuSua}>
            Chỉnh sửa
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nutXoa}
          onPress={xoaHoSo}
        >
          <Ionicons
            name="trash-outline"
            size={19}
            color={mau.trang}
          />

          <Text style={styles.chuXoa}>
            Xóa
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  manHinh: {
    flex: 1,
    backgroundColor: mau.navy,
  },
  noiDung: {
    padding: 16,
    paddingBottom: 28,
  },
  thanhTren: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  tenApp: {
    color: mau.vangSang,
    fontFamily: 'serif',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  trangGiay: {
    backgroundColor: mau.giayKem,
    borderRadius: 14,
    overflow: 'hidden',
  },
  noiDungGiay: {
    padding: 25,
  },
  dauTrang: {
    fontFamily: 'serif',
    color: mau.chuChinh,
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  phuDe: {
    color: mau.chuPhu,
    textAlign: 'center',
    letterSpacing: 2,
    fontSize: 11,
    marginTop: 4,
  },
  keNgang: {
    height: 1,
    backgroundColor: mau.vangDong,
    opacity: 0.6,
    marginVertical: 15,
  },
  thongTin: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  chanDung: {
    width: 100,
    height: 135,
    borderWidth: 2,
    borderColor: mau.navySang,
    backgroundColor: '#C9D4DA',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chuCai: {
    color: mau.navy,
    fontSize: 20,
    fontWeight: 'bold',
  },
  cotThongTin: {
    flex: 1,
  },
  truong: {
    marginBottom: 10,
  },
  nhan: {
    color: mau.chuPhu,
    fontSize: 12,
  },
  giaTri: {
    color: mau.chuChinh,
    fontSize: 16,
    fontWeight: '600',
    marginTop: 3,
  },
  nhomSoThich: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 9,
  },
  theSoThich: {
    backgroundColor: '#D7E0E5',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  chuSoThich: {
    color: mau.navy,
    fontSize: 13,
  },
  dauTrangTri: {
    alignSelf: 'flex-end',
    borderWidth: 2,
    borderColor: mau.doXoa,
    borderRadius: 50,
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-12deg' }],
    marginTop: 20,
    opacity: 0.75,
  },
  chuDau: {
    fontSize: 9,
    color: mau.doXoa,
    fontWeight: 'bold',
  },
  maHoSo: {
    fontFamily: 'monospace',
    fontSize: 13,
    color: mau.chuChinh,
    letterSpacing: 1,
    marginBottom: 4,
  },
  nhomNut: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 18,
  },
  nutSua: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    padding: 14,
    backgroundColor: mau.vangSang,
    borderRadius: 12,
  },
  chuSua: {
    color: mau.navy,
    fontWeight: 'bold',
  },
  nutXoa: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 14,
    backgroundColor: mau.doXoa,
    borderRadius: 12,
  },
  chuXoa: {
    color: mau.trang,
    fontWeight: 'bold',
  },
});