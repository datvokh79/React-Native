
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';
import TravelHeader from '../components/TravelHeader';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TravelHeader
      subtitle="PERSONAL SETTINGS"
      onMenuPress={() => navigation.openDrawer()}
    />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.smallTitle}>ABOUT WONDER ISLAND</Text>
        <Text style={styles.title}>Về ứng dụng</Text>

        <View style={styles.logo}>
          <Text style={styles.logoText}>W.</Text>
        </View>

        <Text style={styles.brand}>WONDER ISLAND</Text>
        <Text style={styles.slogan}>
          Discover the magic of Hon Tre Island.
        </Text>

        <Text style={styles.paragraph}>
          WONDER ISLAND là ứng dụng khám phá du lịch được xây dựng
          với ý tưởng giới thiệu các khu vực trải nghiệm tại
          VinWonders Nha Trang.
        </Text>

        <Text style={styles.paragraph}>
          Ứng dụng giúp người dùng tìm hiểu các địa điểm nổi bật,
          xem thông tin giới thiệu và lưu lại những khu vực yêu thích
          trong hành trình khám phá.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>MỤC TIÊU DỰ ÁN</Text>
          <Text style={styles.cardText}>
            • Xây dựng giao diện khám phá du lịch.
          </Text>
          <Text style={styles.cardText}>
            • Thực hành React Native và Components.
          </Text>
          <Text style={styles.cardText}>
            • Áp dụng Tab, Drawer và Stack Navigation.
          </Text>
          <Text style={styles.cardText}>
            • Thực hành quản lý dữ liệu bằng useState.
          </Text>
        </View>

        <Text style={styles.footer}>
          DỰ ÁN HỌC TẬP · REACT NATIVE · 2026
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 22,
    alignItems: 'center',
  },
  smallTitle: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  title: {
    color: colors.navy,
    fontSize: 25,
    fontWeight: '900',
    marginTop: 7,
  },
  logo: {
    width: 85,
    height: 85,
    borderRadius: 25,
    backgroundColor: colors.ocean,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  logoText: {
    color: colors.white,
    fontSize: 42,
    fontWeight: '900',
  },
  brand: {
    color: colors.navy,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 2,
    marginTop: 17,
  },
  slogan: {
    color: colors.ocean,
    fontSize: 12,
    marginTop: 7,
  },
  paragraph: {
    color: colors.subText,
    fontSize: 13,
    lineHeight: 23,
    textAlign: 'justify',
    marginTop: 22,
  },
  card: {
    width: '100%',
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 20,
    marginTop: 25,
  },
  cardTitle: {
    color: colors.ocean,
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 14,
  },
  cardText: {
    color: colors.text,
    fontSize: 12,
    lineHeight: 25,
  },
  footer: {
    color: colors.subText,
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 30,
  },
});
