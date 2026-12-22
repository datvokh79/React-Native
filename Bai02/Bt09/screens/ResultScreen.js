
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  ScrollView,
} from 'react-native';

import ResultSummary from '../components/ResultSummary';
import colors from '../styles/colors';

export default function ResultScreen({
  deck,
  result,
  onRetry,
  onHome,
}) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>

          {/* Hình minh họa */}
          <View style={styles.imageContainer}>
            <Image
              source={require('../assets/banner-bow.png')}
              style={styles.bannerImage}
              resizeMode="contain"
            />
          </View>

          {/* Tiêu đề */}
          <Text style={styles.topLabel}>
            BỘ SƯU TẬP {deck.name.toUpperCase()}
          </Text>

          <Text style={styles.heading}>
            Bạn làm tốt lắm!
          </Text>

          <Text style={styles.subtitle}>
            Hành trình học từ mới của bạn đã hoàn thành.
          </Text>

          {/* Kết quả học tập */}
          <ResultSummary
            total={result.total}
            remembered={result.remembered}
            review={result.review}
          />

          {/* Học lại */}
          <TouchableOpacity
            style={styles.retryButton}
            onPress={onRetry}
            activeOpacity={0.8}
          >
            <Text style={styles.retryText}>
              ↻  Học lại bộ từ này
            </Text>
          </TouchableOpacity>

          {/* Quay về bộ sưu tập */}
          <TouchableOpacity
            style={styles.homeButton}
            onPress={onHome}
            activeOpacity={0.7}
          >
            <Text style={styles.homeText}>
              ⌂  Về bộ sưu tập
            </Text>
          </TouchableOpacity>

          <Text style={styles.footer}>
            Mỗi ngày một chút, giỏi hơn mỗi ngày ✨
          </Text>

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

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 20,
  },

  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
  },

  bannerImage: {
    width: 150,
    height: 120,
  },

  topLabel: {
    color: colors.purpleDark,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 10,
  },

  heading: {
    color: colors.text,
    fontSize: 25,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 8,
  },

  subtitle: {
    color: colors.subText,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },

  retryButton: {
    backgroundColor: colors.purple,
    paddingVertical: 17,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 25,
    elevation: 3,
  },

  retryText: {
    color: colors.white,
    fontWeight: '900',
    fontSize: 15,
  },

  homeButton: {
    backgroundColor: colors.white,
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1.5,
    borderColor: colors.purpleLight,
  },

  homeText: {
    color: colors.purpleDark,
    fontWeight: '800',
    fontSize: 14,
  },

  footer: {
    color: colors.subText,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 25,
    fontWeight: '600',
  },
});
