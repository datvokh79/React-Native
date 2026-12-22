
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';
import TravelHeader from '../components/TravelHeader';
import ProfileInfo from '../components/ProfileInfo';

export default function ProfileScreen({ navigation, favorites = [] }) {
  return (
    <View style={styles.container}>
      <TravelHeader
        subtitle="MY PERSONAL SPACE"
        onMenuPress={() => navigation.getParent()?.openDrawer()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.heading}>
          <Text style={styles.smallTitle}>ABOUT ME</Text>
          <Text style={styles.title}>Hồ sơ cá nhân</Text>
        </View>

        <ProfileInfo favoriteCount={favorites.length} />

        <View style={styles.menuSection}>
          <Text style={styles.menuHeading}>THÔNG TIN ỨNG DỤNG</Text>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.getParent()?.getParent()?.navigate('About')}
          >
            <Text style={styles.menuIcon}>ⓘ</Text>
            <Text style={styles.menuText}>Giới thiệu ứng dụng</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.getParent()?.getParent()?.navigate('Contact')}
          >
            <Text style={styles.menuIcon}>✉</Text>
            <Text style={styles.menuText}>Liên hệ</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.version}>WONDER ISLAND · VERSION 1.0</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 35,
  },
  heading: {
    marginTop: 12,
    marginBottom: 18,
  },
  smallTitle: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  title: {
    color: colors.navy,
    fontSize: 23,
    fontWeight: '900',
    marginTop: 5,
  },
  menuSection: {
    marginTop: 25,
  },
  menuHeading: {
    color: colors.subText,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.3,
    marginBottom: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
  },
  menuIcon: {
    color: colors.ocean,
    fontSize: 20,
    width: 35,
  },
  menuText: {
    flex: 1,
    color: colors.navy,
    fontSize: 13,
    fontWeight: '700',
  },
  arrow: {
    color: colors.subText,
    fontSize: 23,
  },
  version: {
    textAlign: 'center',
    color: colors.subText,
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 25,
  },
});
