import React from 'react';
import {
  View, Text, TextInput, Pressable,
  ScrollView, KeyboardAvoidingView,
  Platform, Alert, StyleSheet
} from 'react-native';

import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';

import { colors, styles } from './GiaoDien';
import { getMood } from './DuLieuMau';
import ChonCamXuc from './ChonCamXuc';
import BoLocDanhMuc from './BoLocDanhMuc';

export default function SoanGhiChu({
  draft,
  onChange,
  onSave,
  onCancel,
}) {
  const mood = getMood(draft.mood);

  const update = (key, value) => {
    onChange({ ...draft, [key]: value });
  };

  const copy = async () => {
    await Clipboard.setStringAsync(draft.content);
    Alert.alert('MoodNote', 'Đã sao chép nội dung.');
  };

  const paste = async () => {
    const text = await Clipboard.getStringAsync();
    if (text) {
      update(
        'content',
        draft.content ? `${draft.content}\n${text}` : text
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={s.header}>
          <Pressable onPress={onCancel} style={s.iconButton}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>

          <Text style={s.heading}>
            {draft.id ? 'Sửa ghi chú' : 'Ghi chú mới'}
          </Text>

          <View style={{ width: 40 }} />
        </View>

        <View style={s.moodHero}>
          <View style={[
            s.face,
            { backgroundColor: mood.background },
          ]}>
            <Text style={{ fontSize: 48 }}>{mood.emoji}</Text>
          </View>
          <Text style={styles.sectionTitle}>{mood.label}</Text>
          <Text style={styles.subtitle}>
            Hôm nay bạn cảm thấy thế nào?
          </Text>
        </View>

        <ChonCamXuc
          value={draft.mood}
          onChange={(v) => update('mood', v)}
        />

        <Text style={styles.sectionTitle}>Chọn danh mục</Text>
        <BoLocDanhMuc
          value={draft.category}
          onChange={(v) => update('category', v)}
        />

        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
          Tiêu đề
        </Text>
        <TextInput
          value={draft.title}
          onChangeText={(v) => update('title', v)}
          placeholder="Đặt tên cho ghi chú..."
          placeholderTextColor={colors.muted}
          style={styles.input}
        />

        <Text style={[styles.sectionTitle, { marginTop: 18 }]}>
          Nội dung
        </Text>
        <TextInput
          value={draft.content}
          onChangeText={(v) => update('content', v)}
          placeholder="Viết điều bạn muốn lưu lại..."
          placeholderTextColor={colors.muted}
          multiline
          textAlignVertical="top"
          style={[styles.input, { minHeight: 140 }]}
        />

        <View style={s.tools}>
          <Pressable onPress={copy} style={s.tool}>
            <Ionicons name="copy-outline" size={17} color={colors.text} />
            <Text style={s.toolText}>Sao chép</Text>
          </Pressable>

          <Pressable onPress={paste} style={s.tool}>
            <Ionicons name="clipboard-outline" size={17} color={colors.text} />
            <Text style={s.toolText}>Dán</Text>
          </Pressable>
        </View>

        <Pressable
          onPress={onSave}
          style={[styles.primaryButton, { marginTop: 18 }]}
        >
          <Text style={styles.buttonText}>Lưu ghi chú</Text>
        </Pressable>

        <Text style={s.hint}>
          Bản nháp được tự động lưu khi chuyển ứng dụng xuống nền.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.text,
  },
  moodHero: {
    alignItems: 'center',
    marginTop: 24,
    gap: 8,
  },
  face: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  tools: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  tool: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.glass,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  toolText: {
    color: colors.text,
    fontSize: 13,
  },
  hint: {
    color: colors.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 12,
  },
});