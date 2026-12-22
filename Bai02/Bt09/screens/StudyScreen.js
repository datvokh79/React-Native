
import React, { useState, useEffect, useRef } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Animated,
  StyleSheet,
} from 'react-native';

import Flashcard from '../components/Flashcard';
import ProgressBar from '../components/ProgressBar';
import StudyControls from '../components/StudyControls';

import vocabulary from '../data/vocabulary';
import colors from '../styles/colors';

export default function StudyScreen({
  deck,
  onBack,
  onComplete,
}) {
  const words = vocabulary[deck.id] || [];

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [answers, setAnswers] = useState({});

  const slide = useRef(new Animated.Value(0)).current;

  const currentWord = words[index];
  const currentAnswer = answers[currentWord?.id];

  // Đếm số từ đã nhớ và cần ôn tập
  const rememberedCount = Object.values(answers).filter(
    (value) => value === 'remembered'
  ).length;

  const reviewCount = Object.values(answers).filter(
    (value) => value === 'review'
  ).length;

  // Lật lại mặt trước khi chuyển thẻ
  useEffect(() => {
    setFlipped(false);
  }, [index]);

  // Đặt lại tiến trình khi chọn bộ từ khác
  useEffect(() => {
    setIndex(0);
    setFlipped(false);
    setAnswers({});
    slide.setValue(0);
  }, [deck.id]);

  // Hiệu ứng chuyển thẻ
  const changeCard = (nextIndex) => {
    slide.stopAnimation();
    slide.setValue(0);

    Animated.sequence([
      Animated.timing(slide, {
        toValue: nextIndex > index ? -35 : 35,
        duration: 120,
        useNativeDriver: true,
      }),

      Animated.timing(slide, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();

    setIndex(nextIndex);
  };

  // Cập nhật trạng thái học từ
  const updateAnswer = (status) => {
    if (!currentWord) return;

    setAnswers((previous) => {
      const updated = { ...previous };

      if (updated[currentWord.id] === status) {
        delete updated[currentWord.id];
      } else {
        updated[currentWord.id] = status;
      }

      return updated;
    });
  };

  // Chuyển sang thẻ tiếp theo hoặc hoàn thành
  const handleNext = () => {
    if (index < words.length - 1) {
      changeCard(index + 1);
    } else {
      onComplete({
        total: words.length,
        remembered: rememberedCount,
        review: reviewCount,
        answers,
      });
    }
  };

  // Quay lại thẻ trước
  const handlePrevious = () => {
    if (index > 0) {
      changeCard(index - 1);
    }
  };

  // Trường hợp bộ từ không có dữ liệu
  if (words.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📚</Text>

          <Text style={styles.emptyTitle}>
            Chưa có từ vựng
          </Text>

          <Text style={styles.emptyText}>
            Bộ sưu tập này hiện chưa có dữ liệu học tập.
          </Text>

          <TouchableOpacity
            style={styles.backEmptyButton}
            onPress={onBack}
          >
            <Text style={styles.backEmptyText}>
              ← Quay lại
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* Thanh tiêu đề */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.deckName}>
              {deck.name}
            </Text>

            <Text style={styles.deckSubtitle}>
              {deck.subtitle}
            </Text>
          </View>

          <Text style={styles.star}>✦</Text>
        </View>

        {/* Tiến độ học */}
        <ProgressBar
          current={index + 1}
          total={words.length}
        />

        {/* Tiêu đề thẻ */}
        <View style={styles.cardHeader}>
          <Text style={styles.cardLabel}>
            THẺ HỌC TỪ VỰNG
          </Text>

          <Text style={styles.cardNumber}>
            {String(index + 1).padStart(2, '0')} / {words.length}
          </Text>
        </View>

        {/* Flashcard */}
        <Animated.View
          style={{
            transform: [{ translateX: slide }],
          }}
        >
          <Flashcard
            item={currentWord}
            flipped={flipped}
            onFlip={() => setFlipped((value) => !value)}
            cardColor={deck.background}
          />
        </Animated.View>

        {/* Gợi ý */}
        <View style={styles.tip}>
          <Text style={styles.tipIcon}>💡</Text>

          <Text style={styles.tipText}>
            Nhấn vào thẻ để lật và khám phá nghĩa của từ.
          </Text>
        </View>

        {/* Điều khiển học tập */}
        <StudyControls
          onPrevious={handlePrevious}
          onNext={handleNext}
          onRemember={() => updateAnswer('remembered')}
          onReview={() => updateAnswer('review')}
          isRemembered={currentAnswer === 'remembered'}
          isReview={currentAnswer === 'review'}
          isFirst={index === 0}
        />

        {/* Chân trang */}
        <Text style={styles.footer}>
          HỌC MỖI NGÀY · NHỚ LÂU HƠN
        </Text>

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
    padding: 20,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 5,
  },

  backButton: {
    width: 40,
    height: 40,
    backgroundColor: colors.white,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backText: {
    color: colors.text,
    fontSize: 30,
    marginTop: -4,
  },

  headerCenter: {
    flex: 1,
    marginLeft: 13,
  },

  deckName: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
  },

  deckSubtitle: {
    color: colors.subText,
    fontSize: 10,
    marginTop: 2,
  },

  star: {
    fontSize: 27,
    color: colors.yellow,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 12,
  },

  cardLabel: {
    color: colors.subText,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },

  cardNumber: {
    color: colors.purpleDark,
    fontSize: 11,
    fontWeight: '900',
  },

  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    gap: 8,
  },

  tipIcon: {
    fontSize: 17,
  },

  tipText: {
    color: colors.subText,
    fontSize: 10,
  },

  footer: {
    color: colors.subText,
    fontSize: 9,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 25,
  },

  // Giao diện khi bộ từ chưa có dữ liệu
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },

  emptyIcon: {
    fontSize: 55,
    marginBottom: 15,
  },

  emptyTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
  },

  emptyText: {
    color: colors.subText,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },

  backEmptyButton: {
    backgroundColor: colors.purple,
    paddingHorizontal: 30,
    paddingVertical: 13,
    borderRadius: 15,
    marginTop: 22,
  },

  backEmptyText: {
    color: colors.white,
    fontWeight: '800',
  },
});
