
import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function DeckCard({ item, progress = 0, onPress }) {
  const percent = item.total > 0
    ? Math.min(100, Math.round((progress / item.total) * 100))
    : 0;

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={[
        styles.card,
        { backgroundColor: item.background },
      ]}
    >
      {/* Nội dung và hình minh họa */}
      <View style={styles.topRow}>
        <View style={styles.info}>
          <Text style={styles.name}>
            {item.name}
          </Text>

          <Text style={styles.subtitle}>
            {item.subtitle}
          </Text>

          <Text style={styles.description}>
            {item.description}
          </Text>
        </View>

        {/* Hình nhân vật dạng sticker */}
        <View style={styles.imageArea}>
          <Image
            source={item.image}
            style={styles.character}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Tiến độ sưu tầm */}
      <View style={styles.bottomRow}>
        <View style={styles.progressInfo}>
          <Text style={styles.progressText}>
            {progress}/{item.total} thẻ đã sưu tầm
          </Text>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${percent}%`,
                  backgroundColor: item.color,
                },
              ]}
            />
          </View>
        </View>

        <Text style={styles.arrow}>›</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 25,
    padding: 17,
    marginBottom: 16,
    minHeight: 185,
    overflow: 'hidden',
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 125,
  },

  info: {
    flex: 1,
    paddingRight: 5,
  },

  name: {
    color: colors.text,
    fontSize: 23,
    fontWeight: '900',
  },

  subtitle: {
    color: colors.subText,
    fontSize: 12,
    marginTop: 4,
  },

  description: {
    color: colors.text,
    fontSize: 10,
    marginTop: 10,
    lineHeight: 16,
  },

  // Khu vực hình minh họa
  imageArea: {
    width: 125,
    height: 135,
    alignItems: 'center',
    justifyContent: 'center',
  },

  character: {
    width: '100%',
    height: '100%',
  },

  // Thanh tiến độ
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },

  progressInfo: {
    flex: 1,
  },

  progressText: {
    color: colors.text,
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 6,
  },

  progressBackground: {
    height: 9,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 10,
  },

  arrow: {
    fontSize: 28,
    color: colors.text,
    marginLeft: 12,
  },
});
