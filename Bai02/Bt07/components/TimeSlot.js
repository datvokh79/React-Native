import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function TimeSlot({ time, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.slot,
        selected && styles.selected,
      ]}
    >
      <Text style={[
        styles.text,
        selected && styles.selectedText,
      ]}>
        {time}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  slot: {
    width: '30%',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
    marginBottom: 12,
  },

  selected: {
    backgroundColor: colors.ocean,
    borderColor: colors.ocean,
  },

  text: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },

  selectedText: {
    color: colors.white,
  },
});