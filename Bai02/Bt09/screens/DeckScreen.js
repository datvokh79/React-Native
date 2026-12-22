
import React from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

import DeckCard from '../components/DeckCard';
import decks from '../data/decks';
import colors from '../styles/colors';

export default function DeckScreen({ onSelect, records = {} }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* Phần chào mừng */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              XIN CHÀO!🌷
            </Text>

            <Text style={styles.title}>
              Bộ sưu tập
            </Text>

            <Text style={styles.subtitle}>
              Học từ mới, sưu tầm thẻ hay!
            </Text>
          </View>

          <Text style={styles.logo}>💎</Text>
        </View>

        {/* Banner giới thiệu */}
        <View style={styles.banner}>
          <View style={styles.bannerText}>
            <Text style={styles.bannerTag}>
              ♡CÙNG HỌC NÀO!
            </Text>

            <Text style={styles.bannerTitle}>
              Khám phá thế giới từ vựng
            </Text>

            <Text style={styles.bannerSubtitle}>
              Mỗi ngày học một chút, nhớ thêm thật nhiều.
            </Text>
          </View>

          <Image
            source={require('../assets/banner-bow.png')}
            style={styles.bannerImage}
            resizeMode="contain"
          />
        </View>

        {/* Danh sách bộ từ */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            BỘ SƯU TẬP CỦA BẠN
          </Text>

          <Text style={styles.total}>
            {String(decks.length).padStart(2, '0')} bộ từ
          </Text>
        </View>

        {decks.map((deck) => (
          <DeckCard
            key={deck.id}
            item={deck}
            progress={records[deck.id]?.remembered || 0}
            onPress={() => onSelect(deck)}
          />
        ))}

        {/* Chân trang */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerIcon}>✦</Text>

          <Text style={styles.footer}>
            HỌC VUI MỖI NGÀY · FLASHCARD APP
          </Text>

          <Text style={styles.footerIcon}>✦</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },

  container: {
    padding: 22,
    paddingBottom: 35,
  },

  // Phần đầu trang
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 22,
  },

  greeting: {
    color: colors.purpleDark,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },

  title: {
    fontSize: 29,
    fontWeight: '900',
    color: colors.text,
    marginTop: 6,
  },

  subtitle: {
    color: colors.subText,
    fontSize: 12,
    marginTop: 5,
  },

  logo: {
    fontSize: 40,
    color: colors.purple,
  },

  // Banner
  banner: {
    backgroundColor: '#EAE2FF',
    borderRadius: 23,
    padding: 16,
    minHeight: 145,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
    overflow: 'hidden',
  },

  bannerText: {
    flex: 1,
    paddingRight: 5,
  },

  bannerTag: {
    color: colors.purpleDark,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 9,
  },

  bannerTitle: {
    fontSize: 17,
    color: colors.purpleDark,
    fontWeight: '900',
    lineHeight: 23,
  },

  bannerSubtitle: {
    fontSize: 11,
    color: colors.subText,
    marginTop: 8,
    lineHeight: 17,
  },

  bannerImage: {
    width: 105,
    height: 110,
    marginLeft: 5,
  },

  // Tiêu đề bộ sưu tập
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: colors.text,
    letterSpacing: 1,
  },

  total: {
    color: colors.subText,
    fontSize: 10,
    fontWeight: '700',
  },

  // Chân trang
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    gap: 9,
  },

  footer: {
    color: colors.subText,
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: '700',
  },

  footerIcon: {
    color: colors.purple,
    fontSize: 12,
  },
});
