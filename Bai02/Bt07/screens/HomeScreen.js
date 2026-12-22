import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  StyleSheet,
} from 'react-native';

import ServiceCard from '../components/ServiceCard';
import dichVu from '../data/dichVu';
import colors from '../styles/colors';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>NHA TRANG</Text>
          <Text style={styles.subLogo}>STUDIO · PHOTOGRAPHY</Text>
        </View>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>NT</Text>
        </View>
      </View>

      <ImageBackground
        source={require('../assets/banner.jpg')}
        style={styles.banner}
        imageStyle={styles.bannerImage}
      >
        <View style={styles.bannerOverlay}>
          <Text style={styles.bannerSmall}>HELLO, NHA TRANG</Text>

          <Text style={styles.bannerTitle}>
            Lưu giữ khoảnh khắc,{'\n'}chạm vào sắc biển.
          </Text>

          <Text style={styles.bannerDescription}>
            Mỗi bức ảnh là một câu chuyện riêng.
          </Text>
        </View>
      </ImageBackground>

      <View style={styles.intro}>
        <Text style={styles.eyebrow}>OUR PHOTOGRAPHY</Text>
        <Text style={styles.title}>Khám phá dịch vụ</Text>
        <Text style={styles.description}>
          Tìm phong cách chụp ảnh phù hợp với bạn.
        </Text>
      </View>

      <View style={styles.serviceList}>
        {dichVu.map((item) => (
          <ServiceCard
            key={item.id}
            item={item}
            onPress={() =>
              navigation.navigate('ServiceDetail', {
                dichVu: item,
              })
            }
          />
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          NHA TRANG STUDIO · PHOTOGRAPHY
        </Text>
        <Text style={styles.footerSub}>
          Made with sunshine in Nha Trang.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    color: colors.deepSea,
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 2,
  },

  subLogo: {
    color: colors.textLight,
    fontSize: 9,
    letterSpacing: 3,
    marginTop: 3,
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: colors.beachLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.turquoise,
  },

  avatarText: {
    color: colors.ocean,
    fontWeight: '900',
    fontSize: 13,
  },

  banner: {
    height: 230,
    marginHorizontal: 16,
    borderRadius: 22,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    backgroundColor: colors.ocean,
  },

  bannerImage: {
    borderRadius: 22,
  },

  bannerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(4, 48, 55, 0.38)',
    padding: 22,
    justifyContent: 'flex-end',
  },

  bannerSmall: {
    color: colors.sunshine,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },

  bannerTitle: {
    color: colors.white,
    fontSize: 26,
    fontWeight: '900',
    lineHeight: 34,
    marginTop: 10,
  },

  bannerDescription: {
    color: colors.white,
    fontSize: 12,
    marginTop: 8,
  },

  intro: {
    paddingHorizontal: 20,
    marginTop: 28,
    marginBottom: 17,
  },

  eyebrow: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },

  title: {
    color: colors.text,
    fontSize: 23,
    fontWeight: '900',
    marginTop: 6,
  },

  description: {
    color: colors.textLight,
    fontSize: 13,
    marginTop: 5,
  },

  serviceList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 30,
  },

  footerText: {
    color: colors.ocean,
    fontWeight: '900',
    fontSize: 10,
    letterSpacing: 2,
  },

  footerSub: {
    color: colors.textLight,
    fontSize: 11,
    marginTop: 6,
  },
});