import { StyleSheet } from 'react-native';

// Bảng màu chủ đạo của MoodNote
export const colors = {
  lavender: '#B58ADD',
  purple: '#9366C4',
  lightPurple: '#E8C7F0',
  pink: '#F7A5B7',
  peach: '#FFD0BB',
  coral: '#F58C9E',
  cream: '#FFF1EB',

  text: '#523D60',
  muted: '#806C87',

  glass: 'rgba(255,255,255,0.42)',
  glassStrong: 'rgba(255,255,255,0.72)',
  border: 'rgba(255,255,255,0.65)',
  white: '#FFFFFF',
};

// Màu chuyển nền cho từng màn hình
export const gradients = {
  home: ['#F5D8EB', '#E7B5E7', '#BDA1E8'],
  journal: ['#FFF0E7', '#FFCDBD', '#F69BAB'],
  stats: ['#F1D9F3', '#D7B6EB', '#B69AE3'],
};

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },

  title: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '700',
    color: colors.text,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 23,
    color: colors.muted,
  },

  sectionTitle: {
    fontSize: 19,
    lineHeight: 26,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },

  glassCard: {
    backgroundColor: colors.glass,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },

  input: {
    backgroundColor: colors.glassStrong,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 13,
    minHeight: 48,
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },

  primaryButton: {
    backgroundColor: colors.purple,
    borderRadius: 30,
    paddingVertical: 15,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  pill: {
    borderRadius: 30,
    paddingHorizontal: 15,
    paddingVertical: 10,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.glass,
  },

  // Bộ lọc danh mục
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 8,
  },

  categoryPill: {
    minHeight: 38,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.glassStrong,
  },

  categoryText: {
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '500',
    color: colors.text,
    includeFontPadding: true,
  },

  categoryActive: {
    backgroundColor: colors.purple,
  },

  categoryActiveText: {
    color: colors.white,
    fontWeight: '600',
  },
});