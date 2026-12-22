
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function DetailScreen({
  route,
  navigation,
  favorites = [],
  toggleFavorite,
}) {
  const item = route.params?.item;

  if (!item) {
    return (
      <View style={styles.error}>
        <Text style={styles.errorText}>
          Không tìm thấy thông tin địa điểm.
        </Text>

        <TouchableOpacity
          style={styles.backAction}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backActionText}>
            Quay lại
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isFavorite = favorites.some(
    (favorite) => favorite.id === item.id
  );

  const highlights = item.highlights || [];

  const handleFavorite = () => {
    if (toggleFavorite) {
      toggleFavorite(item);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Ảnh đại diện địa điểm */}
        <View style={styles.heroContainer}>
          <Image
            source={item.image}
            style={styles.hero}
            resizeMode="cover"
          />

          <View style={styles.imageOverlay} />

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={handleFavorite}
          >
            <Text style={styles.favoriteText}>
              {isFavorite ? '♥' : '♡'}
            </Text>
          </TouchableOpacity>

          <View style={styles.imageCaption}>
            <Text style={styles.imageCaptionText}>
              WONDER ISLAND · NHA TRANG
            </Text>
          </View>
        </View>

        {/* Nội dung chi tiết */}
        <View style={styles.content}>
          <Text style={styles.category}>
            {item.category}
          </Text>

          <Text style={styles.name}>
            {item.name}
          </Text>

          <Text style={styles.vnName}>
            {item.vietnameseName}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>
            Khám phá địa điểm
          </Text>

          <Text style={styles.description}>
            {item.description}
          </Text>

          <Text style={styles.sectionTitle}>
            Trải nghiệm nổi bật
          </Text>

          {highlights.length > 0 ? (
            highlights.map((highlight, index) => (
              <View
                key={`${item.id}-${index}`}
                style={styles.highlight}
              >
                <View style={styles.checkCircle}>
                  <Text style={styles.check}>✓</Text>
                </View>

                <Text style={styles.highlightText}>
                  {highlight}
                </Text>
              </View>
            ))
          ) : (
            <Text style={styles.description}>
              Thông tin trải nghiệm đang được cập nhật.
            </Text>
          )}

          {/* Ghi chú cuối trang */}
          <View style={styles.note}>
            <Text style={styles.noteTitle}>
              WONDER ISLAND
            </Text>

            <Text style={styles.noteText}>
              Lưu giữ khoảnh khắc và tận hưởng hành trình
              khám phá đảo Hòn Tre. Mỗi điểm đến là một
              trải nghiệm đáng nhớ.
            </Text>
          </View>

          <Text style={styles.disclaimer}>
            Ứng dụng học tập TravellingApp – Không phải
            ứng dụng chính thức của VinWonders.
          </Text>
        </View>
      </ScrollView>

      {/* Thanh thao tác phía dưới */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleFavorite}
        >
          <Text style={styles.actionText}>
            {isFavorite
              ? '♥  Đã yêu thích'
              : '♡  Thêm vào yêu thích'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    paddingBottom: 10,
  },

  error: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: 25,
  },

  errorText: {
    color: colors.text,
    fontSize: 15,
  },

  backAction: {
    marginTop: 18,
    backgroundColor: colors.ocean,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 12,
  },

  backActionText: {
    color: colors.white,
    fontWeight: '800',
  },

  heroContainer: {
    position: 'relative',
  },

  hero: {
    width: '100%',
    height: 320,
  },

  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.10)',
  },

  backButton: {
    position: 'absolute',
    top: 45,
    left: 18,
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  backText: {
    color: colors.navy,
    fontSize: 32,
    lineHeight: 36,
  },

  favoriteButton: {
    position: 'absolute',
    top: 45,
    right: 18,
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  favoriteText: {
    color: colors.favorite,
    fontSize: 23,
  },

  imageCaption: {
    position: 'absolute',
    bottom: 18,
    left: 22,
  },

  imageCaptionText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  content: {
    padding: 22,
    paddingBottom: 30,
  },

  category: {
    color: colors.ocean,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },

  name: {
    color: colors.navy,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 9,
  },

  vnName: {
    color: colors.subText,
    fontSize: 15,
    marginTop: 5,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 22,
  },

  sectionTitle: {
    color: colors.navy,
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 12,
    marginTop: 10,
  },

  description: {
    color: colors.subText,
    fontSize: 13,
    lineHeight: 23,
    textAlign: 'justify',
  },

  highlight: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },

  checkCircle: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: colors.sand,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 11,
  },

  check: {
    color: colors.ocean,
    fontSize: 14,
    fontWeight: '900',
  },

  highlightText: {
    flex: 1,
    color: colors.text,
    fontSize: 13,
    lineHeight: 20,
  },

  note: {
    backgroundColor: colors.sand,
    padding: 18,
    borderRadius: 16,
    marginTop: 22,
  },

  noteTitle: {
    color: colors.ocean,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  noteText: {
    color: colors.navy,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 7,
  },

  disclaimer: {
    color: colors.subText,
    fontSize: 10,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 20,
  },

  bottomBar: {
    padding: 15,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderColor: colors.border,
  },

  actionButton: {
    backgroundColor: colors.ocean,
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
  },

  actionText: {
    color: colors.white,
    fontWeight: '900',
    fontSize: 14,
  },
});
