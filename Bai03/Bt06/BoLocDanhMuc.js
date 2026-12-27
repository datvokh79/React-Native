import React from 'react';
import {
  ScrollView, Pressable, Text, StyleSheet
} from 'react-native';

import { colors } from './GiaoDien';
import { categories } from './DuLieuMau';

export default function BoLocDanhMuc({
  value,
  onChange,
  includeAll = false,
}) {
  const items = includeAll
    ? ['Tất cả', ...categories]
    : categories;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={s.container}
    >
      {items.map((item) => {
        const active = value === item;

        return (
          <Pressable
            key={item}
            onPress={() => onChange(item)}
            style={[
              s.chip,
              active && { backgroundColor: colors.purple },
            ]}
          >
            <Text style={[
              s.label,
              active && { color: colors.white },
            ]}>
              {item}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: {
    gap: 9,
    paddingVertical: 8,
    paddingRight: 12,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 30,
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
  },
});