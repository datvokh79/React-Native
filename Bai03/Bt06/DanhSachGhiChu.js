import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { colors, styles } from './GiaoDien';
import TheGhiChu from './TheGhiChu';

const categories = [
  'Tất cả',
  'Cá nhân',
  'Học tập',
  'Công việc',
  'Ý tưởng',
  'Khác',
];

const normalize = (value = '') =>
  value.toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

export default function DanhSachGhiChu({
  notes = [],
  onEdit,
  onDelete,
  onImportant,
  onlyImportant = false,
}) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');

  const filtered = notes
    .filter((note) => {
      const matchImportant =
        !onlyImportant || note.important;

      const matchCategory =
        category === 'Tất cả' ||
        note.category === category;

      const matchSearch = normalize(
        `${note.title} ${note.content}`
      ).includes(normalize(search.trim()));

      return matchImportant && matchCategory && matchSearch;
    })
    .sort((a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
    );

  return (
    <View style={s.container}>
      {/* Thanh tìm kiếm */}
      <View style={s.search}>
        <Ionicons
          name="search-outline"
          size={21}
          color={colors.muted}
        />

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Tìm kiếm ghi chú..."
          placeholderTextColor={colors.muted}
          style={s.input}
          returnKeyType="search"
          autoCorrect={false}
        />

        {search.length > 0 && (
          <Pressable
            onPress={() => setSearch('')}
            hitSlop={8}
          >
            <Ionicons
              name="close-circle"
              size={21}
              color={colors.muted}
            />
          </Pressable>
        )}
      </View>

      {/* Bộ lọc danh mục */}
      <View style={s.categoryContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={s.categoryScroll}
          contentContainerStyle={s.categoryRow}
          keyboardShouldPersistTaps="handled"
        >
          {categories.map((item) => {
            const active = category === item;

            return (
              <Pressable
                key={item}
                onPress={() => setCategory(item)}
                style={[
                  s.categoryPill,
                  active && s.categoryActive,
                ]}
              >
                <Text
                  numberOfLines={1}
                  style={[
                    s.categoryText,
                    active && s.categoryActiveText,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Danh sách ghi chú */}
      <ScrollView
        style={s.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={s.listContent}
      >
        <Text style={s.count}>
          {filtered.length} ghi chú
        </Text>

        {filtered.length === 0 ? (
          <View style={s.empty}>
            <Text style={s.emptyIcon}>📖</Text>

            <Text style={s.emptyTitle}>
              Chưa có ghi chú phù hợp
            </Text>

            <Text style={s.emptyText}>
              Hãy thử tìm kiếm hoặc đổi danh mục.
            </Text>
          </View>
        ) : (
          filtered.map((note) => (
            <TheGhiChu
              key={note.id}
              note={note}
              onEdit={onEdit}
              onDelete={onDelete}
              onImportant={onImportant}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
  },

  search: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.glassStrong,
    borderRadius: 30,
    paddingHorizontal: 16,
    minHeight: 50,
    borderWidth: 1,
    borderColor: colors.border,
    flexShrink: 0,
  },

  input: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
    fontSize: 15,
    color: colors.text,
  },

  categoryContainer: {
    height: 54,
    flexShrink: 0,
    marginTop: 6,
    marginBottom: 4,
  },

  categoryScroll: {
    flexGrow: 0,
    height: 54,
  },

  categoryRow: {
    alignItems: 'center',
    paddingVertical: 6,
    paddingRight: 12,
    gap: 8,
  },

  categoryPill: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor: colors.glassStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryActive: {
    backgroundColor: colors.purple,
  },

  categoryText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: colors.text,
    includeFontPadding: true,
  },

  categoryActiveText: {
    color: colors.white,
    fontWeight: '600',
  },

  list: {
    flex: 1,
    minHeight: 0,
  },

  listContent: {
    paddingTop: 6,
    paddingBottom: 28,
  },

  count: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.muted,
    marginBottom: 14,
  },

  empty: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 8,
  },

  emptyIcon: {
    fontSize: 40,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },

  emptyText: {
    fontSize: 14,
    color: colors.muted,
    textAlign: 'center',
  },
});