import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';

export default function ScheduleCard({ item }) {
  return (
    <View style={styles.container}>
      {/* Thanh màu nhận diện môn học */}
      <View
        style={[
          styles.colorBar,
          { backgroundColor: item.mau },
        ]}
      />

      <View style={styles.content}>
        {/* Tên môn học và thời gian */}
        <View style={styles.topRow}>
          <View style={styles.subjectInfo}>
            <Text style={styles.subjectName}>
              {item.monHoc}
            </Text>

            <Text style={styles.classroom}>
              {item.phong}
            </Text>
          </View>

          <View style={styles.timeBox}>
            <Text style={styles.startTime}>
              {item.batDau}
            </Text>

            <Text style={styles.timeDivider}>
              {item.ketThuc}
            </Text>
          </View>
        </View>

        {/* Đường phân cách */}
        <View style={styles.divider} />

        {/* Thông tin giảng viên */}
        <View style={styles.bottomRow}>
          <View style={styles.teacherIcon}>
            <Text style={styles.iconText}>GV</Text>
          </View>

          <Text style={styles.teacherName}>
            {item.giangVien}
          </Text>

          <View
            style={[
              styles.subjectDot,
              { backgroundColor: item.mau },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 16,
    marginBottom: 13,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  colorBar: {
    width: 5,
  },

  content: {
    flex: 1,
    padding: 15,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  subjectInfo: {
    flex: 1,
    paddingRight: 10,
  },

  subjectName: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
  },

  classroom: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 6,
  },

  timeBox: {
    alignItems: 'flex-end',
  },

  startTime: {
    color: colors.primary,
    fontSize: 17,
    fontWeight: '900',
  },

  timeDivider: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 3,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 13,
  },

  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  teacherIcon: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconText: {
    color: colors.primary,
    fontSize: 9,
    fontWeight: '900',
  },

  teacherName: {
    color: colors.textSecondary,
    fontSize: 11,
    marginLeft: 9,
    flex: 1,
  },

  subjectDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});