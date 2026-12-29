
import React from 'react';
import { View } from 'react-native';
import {
  Card,
  Text,
  SegmentedButtons,
} from 'react-native-paper';

export default function MucCaiDat({
  settings,
  updateSetting,
  colors,
  font,
  t,
}) {
  const segmentedTheme = {
    colors: {
      secondaryContainer: colors.primary,
      onSecondaryContainer: '#FFFFFF',
      surface: colors.input,
      onSurface: colors.text,
      outline: colors.border,
    },
  };

  // Kiểu chữ dùng cho các nút lựa chọn
  const labelStyle = {
    fontSize: font.normal,
    fontWeight: '600',
  };

  // Kiểu chữ tiêu đề từng nhóm
  const headingStyle = {
    color: colors.text,
    fontSize: font.title,
    fontWeight: 'bold',
    marginBottom: 12,
  };

  return (
    <Card
      style={{
        backgroundColor: colors.surface,
        borderRadius: 18,
      }}
    >
      <Card.Content
        style={{
          paddingVertical: 18,
        }}
      >
        {/* NGÔN NGỮ */}
        <Text style={headingStyle}>
          {t.language}
        </Text>

        <SegmentedButtons
          value={settings.language}
          onValueChange={(value) =>
            updateSetting('language', value)
          }
          buttons={[
            {
              value: 'vi',
              label: t.vietnamese,
              labelStyle,
              style: {
                borderColor: colors.border,
              },
            },
            {
              value: 'en',
              label: t.english,
              labelStyle,
              style: {
                borderColor: colors.border,
              },
            },
          ]}
          theme={segmentedTheme}
        />

        {/* ĐƯỜNG PHÂN CÁCH */}
        <View
          style={{
            height: 1,
            backgroundColor: colors.border,
            marginVertical: 20,
          }}
        />

        {/* CỠ CHỮ */}
        <Text style={headingStyle}>
          {t.fontSize}
        </Text>

        <SegmentedButtons
          value={settings.fontSize}
          onValueChange={(value) =>
            updateSetting('fontSize', value)
          }
          buttons={[
            {
              value: 'small',
              label: t.small,
              labelStyle,
              style: {
                borderColor: colors.border,
              },
            },
            {
              value: 'medium',
              label: t.medium,
              labelStyle,
              style: {
                borderColor: colors.border,
              },
            },
            {
              value: 'large',
              label: t.large,
              labelStyle,
              style: {
                borderColor: colors.border,
              },
            },
          ]}
          theme={segmentedTheme}
        />

        {/* XEM TRƯỚC CỠ CHỮ */}
        <View
          style={{
            backgroundColor: colors.elevated,
            padding: 14,
            borderRadius: 12,
            marginTop: 18,
          }}
        >
          <Text
            style={{
              color: colors.primaryLight,
              fontSize: font.small,
              fontWeight: 'bold',
              marginBottom: 8,
              letterSpacing: 0.5,
            }}
          >
            PREVIEW
          </Text>

          <Text
            style={{
              color: colors.text,
              fontSize: font.normal,
              lineHeight: font.normal * 1.5,
            }}
          >
            {t.preview}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
}
