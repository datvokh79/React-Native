import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { moods } from './DuLieuMau';
import { colors, styles } from './GiaoDien';

export default function ThongKe({ notes }) {
  const [period, setPeriod] = useState('Tuần');

  const today = new Date();
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);

  // Xác định ngày bắt đầu thống kê
  if (period === 'Tuần') {
    start.setDate(
      start.getDate() - ((start.getDay() + 6) % 7)
    );
  } else {
    start.setDate(1);
  }

  const end = new Date(today);
  end.setHours(23, 59, 59, 999);

  // Lọc ghi chú theo thời gian
  const data = notes
    .filter((n) => {
      const date = new Date(n.createdAt);
      return date >= start && date <= end;
    })
    .sort(
      (a, b) =>
        new Date(a.createdAt) - new Date(b.createdAt)
    );

  // Đếm số lượng từng cảm xúc
  const counts = moods.map((mood) => ({
    ...mood,
    count: data.filter((n) => n.mood === mood.id).length,
  }));

  const top = [...counts].sort(
    (a, b) => b.count - a.count
  )[0];

  const days = period === 'Tuần'
    ? 7
    : new Date(
        today.getFullYear(),
        today.getMonth() + 1,
        0
      ).getDate();

  // Tạo lịch cảm xúc
  const calendar = Array.from({ length: days }, (_, i) => {
    const date = new Date(start);
    date.setDate(start.getDate() + i);

    const entries = data.filter((n) =>
      new Date(n.createdAt).toDateString() ===
      date.toDateString()
    );

    return {
      date,
      mood: entries.length
        ? moods.find(
            (m) => m.id === entries[entries.length - 1].mood
          )
        : null,
    };
  });

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={s.content}
    >
      {/* Tiêu đề thống kê */}
      <Text style={s.title}>Dòng cảm xúc</Text>

      <Text style={styles.subtitle}>
        Nhìn lại hành trình cảm xúc của bạn.
      </Text>

      {/* Chuyển đổi tuần và tháng */}
      <View style={s.tabs}>
        {['Tuần', 'Tháng'].map((item) => (
          <Pressable
            key={item}
            onPress={() => setPeriod(item)}
            style={[
              s.tab,
              period === item && {
                backgroundColor: colors.purple,
              },
            ]}
          >
            <Text style={[
              s.tabText,
              {
                color: period === item
                  ? '#FFFFFF'
                  : colors.text,
              },
            ]}>
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Lịch cảm xúc */}
      <View style={styles.glassCard}>
        <Text style={styles.sectionTitle}>
          {period === 'Tuần' ? 'Lịch tuần' : 'Lịch tháng'}
        </Text>

        <View style={s.calendar}>
          {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d) => (
            <View key={d} style={s.cell}>
              <Text style={s.small}>{d}</Text>
            </View>
          ))}

          {Array.from({
            length: period === 'Tuần'
              ? 0
              : (start.getDay() + 6) % 7,
          }, (_, i) => (
            <View
              key={`blank-${i}`}
              style={s.cell}
            />
          ))}

          {calendar.map(({ date, mood }, i) => (
            <View key={i} style={s.cell}>
              <View style={[
                s.day,
                {
                  backgroundColor:
                    mood?.background || colors.glass,
                },
              ]}>
                <Text style={mood ? s.emoji : s.small}>
                  {mood?.emoji || date.getDate()}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={s.gap} />

      {/* Cảm xúc nổi bật */}
      <View style={styles.glassCard}>
        <Text style={styles.sectionTitle}>
          Cảm xúc nổi bật
        </Text>

        <Text style={s.heroEmoji}>
          {data.length ? top.emoji : '🌷'}
        </Text>

        <Text style={styles.subtitle}>
          {data.length
            ? `${top.label} · ${top.count} ghi chú`
            : 'Chưa có dữ liệu trong khoảng thời gian này.'}
        </Text>
      </View>

      <View style={s.gap} />

      {/* Biểu đồ phân bố cảm xúc */}
      <View style={styles.glassCard}>
        <Text style={styles.sectionTitle}>
          Phân bố cảm xúc
        </Text>

        {counts.map((m) => (
          <View key={m.id} style={s.countRow}>
            <Text style={s.small}>
              {m.emoji}  {m.label} · {m.count}
            </Text>

            <View style={s.track}>
              <View style={[
                s.bar,
                {
                  backgroundColor: m.color,
                  width: `${
                    data.length
                      ? (m.count / data.length) * 100
                      : 0
                  }%`,
                },
              ]} />
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },

  title: {
    fontSize: 26,
    lineHeight: 34,
    fontWeight: '700',
    color: colors.text,
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.glass,
    borderRadius: 30,
    padding: 5,
    marginVertical: 18,
  },

  tab: {
    flex: 1,
    borderRadius: 25,
    paddingVertical: 10,
    alignItems: 'center',
  },

  tabText: {
    fontWeight: '600',
  },

  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  cell: {
    width: '14.2857%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
  },

  day: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emoji: {
    fontSize: 20,
  },

  small: {
    color: colors.text,
    fontSize: 12,
  },

  heroEmoji: {
    fontSize: 38,
    textAlign: 'center',
  },

  gap: {
    height: 16,
  },

  countRow: {
    marginBottom: 12,
  },

  track: {
    height: 9,
    backgroundColor: colors.glass,
    borderRadius: 6,
    marginTop: 7,
    overflow: 'hidden',
  },

  bar: {
    height: 9,
    borderRadius: 6,
  },
});