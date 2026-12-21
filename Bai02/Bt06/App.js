import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';

import colors from './styles/colors';

// Import dữ liệu
import lichHoc from './data/lichHoc';

// Import các component
import Header from './components/Header';
import WeekNavigator from './components/WeekNavigator';
import DailyOverview from './components/DailyOverview';
import ScheduleCard from './components/ScheduleCard';
import EmptyState from './components/EmptyState';

export default function App() {
  // Ngày đang được chọn
  const [ngayDangChon, setNgayDangChon] = useState(1);

  // Lọc lịch học theo ngày
  const danhSachLich = lichHoc
    .filter((item) => item.ngay === ngayDangChon)
    .sort((a, b) => a.batDau.localeCompare(b.batDau));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.header}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <Header />

        {/* Chọn ngày trong tuần */}
        <WeekNavigator
          ngayDangChon={ngayDangChon}
          onChonNgay={setNgayDangChon}
          lichHoc={lichHoc}
        />

        {/* Thống kê lịch học */}
        <DailyOverview
          ngayDangChon={ngayDangChon}
          danhSachLich={danhSachLich}
        />

        {/* Danh sách lịch học */}
        <View style={styles.scheduleSection}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>
                Lịch học của bạn
              </Text>

              <Text style={styles.sectionSubtitle}>
                Các lớp học được sắp xếp theo thời gian
              </Text>
            </View>

            <View style={styles.countBadge}>
              <Text style={styles.countText}>
                {danhSachLich.length} LỊCH
              </Text>
            </View>
          </View>

          {danhSachLich.length > 0 ? (
            danhSachLich.map((item) => (
              <ScheduleCard
                key={item.id}
                item={item}
              />
            ))
          ) : (
            <EmptyState />
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>
            CAMPUS 24
          </Text>

          <Text style={styles.footerText}>
            Quản lý thời gian – Làm chủ việc học
          </Text>

          <Text style={styles.studentName}>
            DESIGNED BY VÕ TIẾN ĐẠT
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    paddingBottom: 30,
  },

  scheduleSection: {
    marginHorizontal: 20,
    marginTop: 27,
  },

  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  sectionTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '900',
  },

  sectionSubtitle: {
    color: colors.textSecondary,
    fontSize: 10,
    marginTop: 5,
  },

  countBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 10,
  },

  countText: {
    color: colors.primary,
    fontSize: 9,
    fontWeight: '900',
  },

  footer: {
    alignItems: 'center',
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginHorizontal: 20,
  },

  footerBrand: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 2,
  },

  footerText: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 6,
  },

  studentName: {
    color: colors.textSecondary,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 12,
  },
});