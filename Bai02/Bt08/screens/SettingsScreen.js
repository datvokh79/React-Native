
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Switch,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';
import TravelHeader from '../components/TravelHeader';

export default function SettingsScreen({ navigation }) {
  const [notifications, setNotifications] = useState(true);
  const [showTips, setShowTips] = useState(true);

  return (
    <View style={styles.container}>
      <TravelHeader
        subtitle="PERSONAL SETTINGS"
        onMenuPress={() => navigation.openDrawer()}
      />

      <View style={styles.content}>
        <Text style={styles.smallTitle}>PREFERENCES</Text>
        <Text style={styles.title}>Cài đặt</Text>
        <Text style={styles.description}>
          Tùy chỉnh trải nghiệm sử dụng ứng dụng.
        </Text>

        <View style={styles.group}>
          <Text style={styles.groupTitle}>GIAO DIỆN</Text>

          <View style={styles.item}>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Chế độ sáng</Text>
              <Text style={styles.itemDescription}>
                Giao diện sáng Luxury Resort
              </Text>
            </View>
            <Text style={styles.active}>Đang bật</Text>
          </View>
        </View>

        <View style={styles.group}>
          <Text style={styles.groupTitle}>THÔNG BÁO</Text>

          <View style={styles.item}>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Thông báo</Text>
              <Text style={styles.itemDescription}>
                Bật hoặc tắt thông báo ứng dụng
              </Text>
            </View>

            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{
                false: colors.border,
                true: colors.aqua,
              }}
              thumbColor={colors.ocean}
            />
          </View>

          <View style={styles.item}>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Gợi ý khám phá</Text>
              <Text style={styles.itemDescription}>
                Hiển thị gợi ý trải nghiệm
              </Text>
            </View>

            <Switch
              value={showTips}
              onValueChange={setShowTips}
              trackColor={{
                false: colors.border,
                true: colors.aqua,
              }}
              thumbColor={colors.ocean}
            />
          </View>
        </View>

        <View style={styles.group}>
          <Text style={styles.groupTitle}>THÔNG TIN</Text>

          <View style={styles.item}>
            <Text style={styles.itemTitle}>Phiên bản ứng dụng</Text>
            <Text style={styles.active}>1.0.0</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 12,
  },
  smallTitle: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  title: {
    color: colors.navy,
    fontSize: 25,
    fontWeight: '900',
    marginTop: 6,
  },
  description: {
    color: colors.subText,
    fontSize: 12,
    marginTop: 7,
  },
  group: {
    marginTop: 28,
  },
  groupTitle: {
    color: colors.subText,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.3,
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 14,
    marginBottom: 9,
  },
  itemText: {
    flex: 1,
    paddingRight: 10,
  },
  itemTitle: {
    color: colors.navy,
    fontSize: 13,
    fontWeight: '800',
  },
  itemDescription: {
    color: colors.subText,
    fontSize: 11,
    marginTop: 5,
  },
  active: {
    color: colors.ocean,
    fontSize: 11,
    fontWeight: '800',
  },
});
