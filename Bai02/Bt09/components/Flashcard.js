
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  Animated,
  TouchableWithoutFeedback,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function Flashcard({ item, flipped, onFlip, cardColor }) {
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(rotate, {
      toValue: flipped ? 1 : 0,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
  }, [flipped]);

  const frontRotate = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backRotate = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const frontOpacity = rotate.interpolate({
    inputRange: [0, 0.5, 0.51, 1],
    outputRange: [1, 1, 0, 0],
  });

  const backOpacity = rotate.interpolate({
    inputRange: [0, 0.49, 0.5, 1],
    outputRange: [0, 0, 1, 1],
  });

  return (
    <TouchableWithoutFeedback onPress={onFlip}>
      <View style={styles.wrapper}>
        {/* MẶT TRƯỚC */}
        <Animated.View
          style={[
            styles.card,
            { backgroundColor: cardColor },
            {
              opacity: frontOpacity,
              transform: [
                { perspective: 1000 },
                { rotateY: frontRotate },
              ],
            },
          ]}
        >
          <Text style={styles.label}>TỪ VỰNG TIẾNG ANH</Text>

          <View style={styles.character}>
            {item.image ? (
              <Image
                source={item.image}
                style={styles.characterImage}
                resizeMode="contain"
              />
            ) : item.imageUrl ? (
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.characterImage}
                resizeMode="contain"
              />
            ) : (
              <Text style={styles.emoji}>{item.icon || '✨'}</Text>
            )}
          </View>

          <Text style={styles.word}>{item.word}</Text>

          <Text style={styles.hint}>
            Nhấn vào thẻ để xem nghĩa
          </Text>

          <Text style={styles.number}>✦ 01 ✦</Text>
        </Animated.View>

        {/* MẶT SAU */}
        <Animated.View
          style={[
            styles.card,
            styles.backCard,
            {
              opacity: backOpacity,
              transform: [
                { perspective: 1000 },
                { rotateY: backRotate },
              ],
            },
          ]}
        >
          <Text style={styles.label}>NGHĨA TIẾNG VIỆT</Text>

          <View style={styles.character}>
            {item.image ? (
              <Image
                source={item.image}
                style={styles.characterImage}
                resizeMode="contain"
              />
            ) : (
              <Text style={styles.emoji}>{item.icon || '✨'}</Text>
            )}
          </View>

          <Text style={styles.meaning}>{item.meaning}</Text>

          <View style={styles.exampleBox}>
            <Text style={styles.exampleLabel}>VÍ DỤ</Text>
            <Text style={styles.example}>{item.example}</Text>
          </View>

          <Text style={styles.hint}>Nhấn để lật lại</Text>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    height: 420,
    width: '100%',
  },

  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 30,
    backgroundColor: colors.purpleLight,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backfaceVisibility: 'hidden',
    borderWidth: 5,
    borderColor: '#FFFFFF',
  },

  backCard: {
    backgroundColor: colors.pinkLight,
  },

  label: {
    position: 'absolute',
    top: 28,
    color: colors.purpleDark,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },

  character: {
    width: 190,
    height: 190,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    overflow: 'hidden',
  },

  characterImage: {
    width: '90%',
    height: '90%',
  },

  emoji: {
    fontSize: 100,
  },

  word: {
    fontSize: 34,
    fontWeight: '900',
    color: colors.text,
  },

  meaning: {
    fontSize: 30,
    fontWeight: '900',
    color: colors.purpleDark,
    marginTop: 10,
    textAlign: 'center',
  },

  exampleBox: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    padding: 18,
    borderRadius: 18,
    width: '100%',
    marginTop: 25,
  },

  exampleLabel: {
    color: colors.purpleDark,
    fontSize: 10,
    fontWeight: '900',
    marginBottom: 8,
  },

  example: {
    color: colors.text,
    fontSize: 15,
    textAlign: 'center',
  },

  hint: {
    position: 'absolute',
    bottom: 32,
    color: colors.subText,
    fontSize: 11,
  },

  number: {
    position: 'absolute',
    bottom: 65,
    color: colors.purpleDark,
    fontSize: 12,
    fontWeight: '900',
  },
});
