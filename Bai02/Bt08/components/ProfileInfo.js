
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import colors from '../styles/colors';

export default function ProfileInfo({ favoriteCount = 0 }) {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>Đ</Text>
      </View>

      <Text style={styles.name}>Võ Tiến Đạt</Text>
      <Text style={styles.username}>@tiendat</Text>

      <View style={styles.tag}>
        <Text style={styles.tagText}>TRAVEL EXPLORER</Text>
      </View>

      <Text style={styles.description}>
        Sinh viên Công nghệ thông tin. Yêu thích khám phá,
        du lịch và lưu giữ những khoảnh khắc đẹp.
      </Text>

      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Text style={styles.number}>{favoriteCount}</Text>
          <Text style={styles.label}>Yêu thích</Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.infoItem}>
          <Text style={styles.number}>06</Text>
          <Text style={styles.label}>Địa điểm</Text>
        </View>
      </View>

      <View style={styles.studentInfo}>
        <Text style={styles.detail}>Mã sinh viên: CDCNTT18B09</Text>
        <Text style={styles.detail}>Lớp: CĐ-CNTT18B</Text>
        <Text style={styles.detail}>
          Trường: Cao đẳng Kỹ thuật Công nghệ Nha Trang
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    elevation: 3,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: colors.ocean,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: colors.sand,
  },
  avatarText: {
    color: colors.white,
    fontSize: 38,
    fontWeight: '900',
  },
  name: {
    color: colors.navy,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 15,
  },
  username: {
    color: colors.subText,
    fontSize: 13,
    marginTop: 4,
  },
  tag: {
    backgroundColor: colors.sand,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 12,
  },
  tagText: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  description: {
    color: colors.subText,
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 18,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: 22,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
  },
  number: {
    color: colors.ocean,
    fontSize: 21,
    fontWeight: '900',
  },
  label: {
    color: colors.subText,
    fontSize: 11,
    marginTop: 4,
  },
  separator: {
    width: 1,
    height: 35,
    backgroundColor: colors.border,
  },
  studentInfo: {
    width: '100%',
    marginTop: 18,
    gap: 10,
  },
  detail: {
    color: colors.text,
    fontSize: 12,
    lineHeight: 18,
  },
});
