
import React from 'react';
import { View } from 'react-native';
import {
  Card,
  Text,
  TextInput,
  Divider,
} from 'react-native-paper';

export default function TheThongTin({
  settings,
  updateSetting,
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
      {/* THÔNG TIN TÀI KHOẢN */}
      <Card.Content
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 18,
          gap: 14,
        }}
      >
        {/* AVATAR */}
        <View
          style={{
            width: 54,
            height: 54,
            borderRadius: 18,
            backgroundColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              color: '#FFFFFF',
              fontSize: font.heading,
              fontWeight: '900',
            }}
          >
            {(settings.fullName.trim()[0] || 'N').toUpperCase()}
          </Text>
        </View>

        {/* TÊN VÀ EMAIL */}
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: colors.text,
              fontSize: font.title,
              fontWeight: 'bold',
            }}
          >
            {settings.fullName || t.fullName}
          </Text>

          <Text
            style={{
              color: colors.secondary,
              fontSize: font.normal,
              marginTop: 4,
            }}
          >
            {settings.email || '—'}
          </Text>
        </View>
      </Card.Content>

      <Divider
        style={{ backgroundColor: colors.border }}
      />

      {/* FORM NHẬP THÔNG TIN */}
      <Card.Content
        style={{ paddingVertical: 16 }}
      >
        {/* HỌ VÀ TÊN */}
        <Text
          style={{
            color: colors.secondary,
            fontSize: font.normal,
            marginBottom: 7,
          }}
        >
          {t.fullName}
        </Text>

        <TextInput
          mode="outlined"
          value={settings.fullName}
          onChangeText={(value) =>
            updateSetting('fullName', value)
          }
          placeholder={t.namePlaceholder}
          outlineColor={colors.border}
          activeOutlineColor={colors.primary}
          textColor={colors.text}
          placeholderTextColor={colors.secondary}
          style={{
            backgroundColor: colors.input,
          }}
          contentStyle={{
            fontSize: font.normal,
            color: colors.text,
            paddingVertical: 5,
          }}
          dense
        />

        {/* EMAIL */}
        <Text
          style={{
            color: colors.secondary,
            fontSize: font.normal,
            marginTop: 15,
            marginBottom: 7,
          }}
        >
          {t.email}
        </Text>

        <TextInput
          mode="outlined"
          value={settings.email}
          onChangeText={(value) =>
            updateSetting('email', value)
          }
          placeholder={t.emailPlaceholder}
          keyboardType="email-address"
          autoCapitalize="none"
          outlineColor={colors.border}
          activeOutlineColor={colors.primary}
          textColor={colors.text}
          placeholderTextColor={colors.secondary}
          style={{
            backgroundColor: colors.input,
          }}
          contentStyle={{
            fontSize: font.normal,
            color: colors.text,
            paddingVertical: 5,
          }}
          dense
        />
      </Card.Content>
    </Card>
  );
}
