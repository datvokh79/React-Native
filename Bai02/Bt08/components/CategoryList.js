
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import colors from '../styles/colors';

const categories = [
  'Tất cả',
  'Phiêu lưu',
  'Giải trí',
  'Thiên nhiên',
  'Khám phá',
  'Thư giãn',
];

export default function CategoryList({ selected, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((category) => {
        const active = selected === category;

        return (
          <TouchableOpacity
            key={category}
            style={[
              styles.item,
              active && styles.activeItem,
            ]}
            onPress={() => onSelect(category)}
          >
            <Text
              style={[
                styles.text,
                active && styles.activeText,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    gap: 9,
  },
  item: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  activeItem: {
    backgroundColor: colors.ocean,
    borderColor: colors.ocean,
  },
  text: {
    fontSize: 12,
    color: colors.subText,
    fontWeight: '600',
  },
  activeText: {
    color: colors.white,
  },
});
