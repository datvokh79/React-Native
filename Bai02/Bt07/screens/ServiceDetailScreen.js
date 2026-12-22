import React from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function ServiceDetailScreen({ route, navigation }) {
  const { dichVu } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={dichVu.anh}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text style={styles.category}>{dichVu.nhom} PHOTOGRAPHY</Text>

        <Text style={styles.title}>{dichVu.ten}</Text>

        <Text style={styles.description}>
          {dichVu.moTa}
        </Text>

        <View style={styles.infoBox}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>THỜI LƯỢNG</Text>
            <Text style={styles.infoValue}>{dichVu.thoiLuong}</Text>
          </View>

          <View style={styles.separator} />

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>CHI PHÍ</Text>
            <Text style={styles.price}>
              {dichVu.gia.toLocaleString('vi-VN')}đ
            </Text>
          </View>
        </View>

        <Text style={styles.noteTitle}>VỀ BUỔI CHỤP</Text>

        <Text style={styles.note}>
          Studio sẽ liên hệ và trao đổi với khách hàng về phong cách
          chụp trước buổi hẹn. Bạn có thể lựa chọn thời gian phù hợp
          ở bước tiếp theo.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() =>
            navigation.navigate('Booking', {
              dichVu,
            })
          }
        >
          <Text style={styles.buttonText}>ĐẶT LỊCH NGAY →</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  image: {
    width: '100%',
    height: 300,
    backgroundColor: colors.sand,
  },

  content: {
    padding: 22,
  },

  category: {
    color: colors.ocean,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },

  title: {
    color: colors.text,
    fontSize: 27,
    fontWeight: '900',
    marginTop: 10,
  },

  description: {
    color: colors.textLight,
    fontSize: 14,
    lineHeight: 23,
    marginTop: 13,
  },

  infoBox: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    marginTop: 25,
    alignItems: 'center',
  },

  infoItem: {
    flex: 1,
  },

  infoLabel: {
    color: colors.textLight,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },

  infoValue: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
    marginTop: 8,
  },

  price: {
    color: colors.ocean,
    fontSize: 19,
    fontWeight: '900',
    marginTop: 7,
  },

  separator: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
    marginHorizontal: 15,
  },

  noteTitle: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '900',
    marginTop: 25,
  },

  note: {
    color: colors.textLight,
    fontSize: 13,
    lineHeight: 22,
    marginTop: 9,
  },

  button: {
    backgroundColor: colors.ocean,
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 25,
  },

  buttonText: {
    color: colors.white,
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 1,
  },
});