
import React from 'react';
import { View, Switch } from 'react-native';
import { Card, Text } from 'react-native-paper';

export default function ChuyenDoi({
  value,
  onValueChange,
  colors,
  font,
  t,
}) {
  return (
    <Card
      style={{
        backgroundColor: colors.surface,
        borderRadius: 18,
      }}
    >
      <Card.Content
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 17,
          gap: 12,
        }}
      >
        <View style={{ flex: 1 }}>
          {/* TIÊU ĐỀ */}
          <Text
            style={{
              color: colors.text,
              fontSize: font.title,
              fontWeight: 'bold',
              lineHeight: font.title * 1.4,
            }}
          >
            {t.notification}
          </Text>

          {/* MÔ TẢ */}
          <Text
            style={{
              color: colors.secondary,
              fontSize: font.small,
              marginTop: 5,
              lineHeight: font.small * 1.5,
            }}
          >
            {t.notificationDesc}
          </Text>
        </View>

        {/* CÔNG TẮC THÔNG BÁO */}
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{
            false: colors.border,
            true: colors.primary,
          }}
          thumbColor="#FFFFFF"
        />
      </Card.Content>
    </Card>
  );
}
