import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function NutBam({
  text,
  icon = 'play',
  onPress,
  doMau = false,
}) {
  // Chọn màu gradient theo trạng thái nút
  const mauNen = doMau
    ? ['#FF7680', '#FF385D']
    : ['#8656FF', '#5124F5'];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chaNut,
        pressed && styles.dangNhan,
      ]}
    >
      <LinearGradient
        colors={mauNen}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.nut}
      >
        <Ionicons
          name={icon}
          size={20}
          color="white"
        />

        <Text style={styles.chu}>
          {text}
        </Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chaNut: {
    borderRadius: 28,
    overflow: 'hidden',
  },

  dangNhan: {
    opacity: 0.8,
  },

  nut: {
    height: 54,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  chu: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});