
import React from 'react';
import { View, Pressable } from 'react-native';
import { Text } from 'react-native-paper';

function LuaChon({
  title,
  description,
  icon,
  selected,
  colors,
  font,
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: 1,
        minHeight: 135,
        padding: 14,
        borderRadius: 16,
        backgroundColor: colors.surface,
        borderWidth: selected ? 2 : 1,
        borderColor: selected
          ? colors.primary
          : colors.border,
      }}
    >
      <Text
        style={{
          fontSize: font.heading,
          color: colors.primaryLight,
        }}
      >
        {icon}
      </Text>

      <Text
        style={{
          color: colors.text,
          fontSize: font.normal,
          fontWeight: 'bold',
          marginTop: 8,
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          color: colors.secondary,
          fontSize: font.small,
          marginTop: 5,
          lineHeight: font.small * 1.4,
        }}
      >
        {description}
      </Text>

      {selected && (
        <View
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            width: 9,
            height: 9,
            borderRadius: 10,
            backgroundColor: colors.primary,
          }}
        />
      )}
    </Pressable>
  );
}

export default function TheGiaoDien({
  theme,
  updateSetting,
  colors,
  font,
  t,
}) {
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 12,
      }}
    >
      <LuaChon
        title={t.dark}
        description={t.darkDesc}
        icon="☾"
        selected={theme === 'dark'}
        colors={colors}
        font={font}
        onPress={() =>
          updateSetting('theme', 'dark')
        }
      />

      <LuaChon
        title={t.light}
        description={t.lightDesc}
        icon="☀"
        selected={theme === 'light'}
        colors={colors}
        font={font}
        onPress={() =>
          updateSetting('theme', 'light')
        }
      />
    </View>
  );
}
