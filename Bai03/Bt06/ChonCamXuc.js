import React, { useRef, useEffect } from 'react';
import {
  View, Text, Pressable, Animated, StyleSheet
} from 'react-native';

import { moods } from './DuLieuMau';
import { colors } from './GiaoDien';

function MoodButton({ item, selected, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: selected ? 1.12 : 1,
      useNativeDriver: true,
      friction: 5,
    }).start();
  }, [selected]);

  return (
    <Pressable onPress={onPress} style={s.item}>
      <Animated.View
        style={[
          s.circle,
          {
            backgroundColor: selected
              ? item.background
              : 'rgba(255,255,255,0.38)',
            borderColor: selected ? item.color : colors.border,
            transform: [{ scale }],
          },
        ]}
      >
        <Text style={s.emoji}>{item.emoji}</Text>
      </Animated.View>

      <Text style={[s.label, selected && s.active]}>
        {item.label}
      </Text>
    </Pressable>
  );
}

export default function ChonCamXuc({ value, onChange }) {
  return (
    <View style={s.row}>
      {moods.map((item) => (
        <MoodButton
          key={item.id}
          item={item}
          selected={value === item.id}
          onPress={() => onChange(item.id)}
        />
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 9,
  },
  circle: {
    width: 48,
    height: 48,
    borderRadius: 25,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 29,
  },
  label: {
    fontSize: 10,
    color: colors.muted,
    textAlign: 'center',
  },
  active: {
    color: colors.text,
    fontWeight: '700',
  },
});