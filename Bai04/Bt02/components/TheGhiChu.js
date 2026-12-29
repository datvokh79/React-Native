
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';

import {
  mauSac,
  kichThuoc,
  khoangCach,
  boGoc,
} from '../utils/mauSac';

import { layDanhMuc } from '../utils/danhMuc';
import { dinhDangNgay } from '../utils/dinhDangNgay';

export default function TheGhiChu({
  ghiChu,
  onXem,
  onSua,
  onXoa,
}) {
  const danhMuc = layDanhMuc(ghiChu.category);

  const noiDungRutGon =
    ghiChu.content.length > 110
      ? ghiChu.content.substring(0, 110) + '...'
      : ghiChu.content;

  return (
    <Pressable
      onPress={onXem}
      style={({ pressed }) => [
        styles.the,
        pressed && styles.theDuocNhan,
      ]}
    >
      <View style={styles.hangDau}>
        <View
          style={[
            styles.nhanDanhMuc,
            { backgroundColor: danhMuc.background },
          ]}
        >
          <Text
            style={[
              styles.chuDanhMuc,
              { color: danhMuc.color },
            ]}
          >
            {danhMuc.name}
          </Text>
        </View>

        <View style={styles.nhomNut}>
          <Pressable
            onPress={onSua}
            hitSlop={8}
            style={styles.nut}
          >
            <MaterialCommunityIcons
              name="pencil-outline"
              size={19}
              color={mauSac.chuPhu}
            />
          </Pressable>

          <Pressable
            onPress={onXoa}
            hitSlop={8}
            style={styles.nut}
          >
            <MaterialCommunityIcons
              name="trash-can-outline"
              size={19}
              color={mauSac.loi}
            />
          </Pressable>
        </View>
      </View>

      <Text style={styles.tieuDe} numberOfLines={2}>
        {ghiChu.title}
      </Text>

      <Text style={styles.noiDung} numberOfLines={3}>
        {noiDungRutGon || 'Chưa có nội dung.'}
      </Text>

      <View style={styles.chanThe}>
        <MaterialCommunityIcons
          name="clock-outline"
          size={14}
          color={mauSac.chuPhu}
        />

        <Text style={styles.ngayCapNhat}>
          Cập nhật {dinhDangNgay(ghiChu.updatedAt)}
        </Text>

        <MaterialCommunityIcons
          name="arrow-up-right"
          size={17}
          color={mauSac.nhan}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  the: {
    backgroundColor: mauSac.the,
    borderRadius: boGoc.lon,
    padding: khoangCach.lon,
    marginBottom: khoangCach.vua,
    borderWidth: 1,
    borderColor: mauSac.duongVien,
  },

  theDuocNhan: {
    opacity: 0.75,
  },

  hangDau: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: khoangCach.vua,
  },

  nhanDanhMuc: {
    paddingHorizontal: khoangCach.vua,
    paddingVertical: khoangCach.ratNho,
    borderRadius: boGoc.tron,
  },

  chuDanhMuc: {
    fontSize: kichThuoc.ratNho,
    fontWeight: '700',
  },

  nhomNut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: khoangCach.vua,
  },

  nut: {
    padding: 2,
  },

  tieuDe: {
    color: mauSac.chuChinh,
    fontSize: kichThuoc.lon,
    fontWeight: '700',
    marginBottom: khoangCach.nho,
  },

  noiDung: {
    color: mauSac.chuPhu,
    fontSize: kichThuoc.binhThuong,
    lineHeight: 23,
  },

  chanThe: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: khoangCach.lon,
    paddingTop: khoangCach.vua,
    borderTopWidth: 1,
    borderTopColor: mauSac.duongVien,
    gap: khoangCach.ratNho,
  },

  ngayCapNhat: {
    flex: 1,
    color: mauSac.chuPhu,
    fontSize: kichThuoc.ratNho,
  },
});
