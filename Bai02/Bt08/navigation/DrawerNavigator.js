
import React from 'react';

import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from '@react-navigation/drawer';

import { View, Text, StyleSheet } from 'react-native';

import colors from '../styles/colors';
import StackNavigator from './StackNavigator';

import AboutScreen from '../screens/AboutScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ContactScreen from '../screens/ContactScreen';

const Drawer = createDrawerNavigator();

// Điều hướng về màn hình Trang chủ
const goHome = (navigation) => {
  navigation.navigate('Explore', {
    screen: 'MainTabs',
    params: {
      screen: 'Home',
    },
  });
};

// Nội dung menu Drawer tùy chỉnh
function CustomDrawerContent(props) {
  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={styles.drawerContent}
    >
      {/* Phần đầu menu */}
      <View style={styles.drawerHeader}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>W.</Text>
        </View>

        <Text style={styles.brand}>WONDER ISLAND</Text>
        <Text style={styles.slogan}>DISCOVER THE MAGIC</Text>
      </View>

      {/* Mục Trang chủ */}
      <DrawerItem
        label="Trang chủ"
        labelStyle={styles.homeLabel}
        icon={() => (
          <Text style={styles.icon}>⌂</Text>
        )}
        onPress={() => goHome(props.navigation)}
      />

      {/* Các mục menu còn lại */}
      <DrawerItemList {...props} />

      {/* Phần cuối menu */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          KHÁM PHÁ ĐẢO HÒN TRE
        </Text>

        <Text style={styles.version}>
          VERSION 1.0.0
        </Text>
      </View>
    </DrawerContentScrollView>
  );
}

// Drawer Navigator chính
export default function DrawerNavigator({
  favorites,
  toggleFavorite,
}) {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent {...props} />
      )}
      screenOptions={{
        headerShown: false,

        drawerActiveTintColor: colors.ocean,
        drawerInactiveTintColor: colors.navy,
        drawerActiveBackgroundColor: '#E8F6F7',

        drawerLabelStyle: {
          fontSize: 13,
          fontWeight: '700',
          marginLeft: -12,
        },

        drawerStyle: {
          backgroundColor: colors.white,
          width: 285,
        },
      }}
    >
      {/* Stack chứa các màn hình chính */}
      <Drawer.Screen
        name="Explore"
        options={{
          title: 'Khám phá',
          drawerLabel: 'Khám phá',
          drawerItemStyle: { height: 0 },
        }}
      >
        {(props) => (
          <StackNavigator
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Drawer.Screen>

      {/* Giới thiệu ứng dụng */}
      <Drawer.Screen
        name="About"
        component={AboutScreen}
        options={{
          title: 'Giới thiệu',
          drawerLabel: 'Giới thiệu ứng dụng',
          drawerIcon: () => (
            <Text style={styles.icon}>ⓘ</Text>
          ),
        }}
      />

      {/* Cài đặt */}
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Cài đặt',
          drawerLabel: 'Cài đặt',
          drawerIcon: () => (
            <Text style={styles.icon}>⚙</Text>
          ),
        }}
      />

      {/* Liên hệ */}
      <Drawer.Screen
        name="Contact"
        component={ContactScreen}
        options={{
          title: 'Liên hệ',
          drawerLabel: 'Liên hệ',
          drawerIcon: () => (
            <Text style={styles.icon}>✉</Text>
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

// Styles
const styles = StyleSheet.create({
  drawerContent: {
    flexGrow: 1,
  },

  drawerHeader: {
    backgroundColor: colors.sand,
    padding: 25,
    paddingTop: 35,
    marginBottom: 12,
  },

  logo: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: colors.ocean,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoText: {
    color: colors.white,
    fontSize: 28,
    fontWeight: '900',
  },

  brand: {
    color: colors.navy,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 14,
  },

  slogan: {
    color: colors.ocean,
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 5,
  },

  icon: {
    color: colors.ocean,
    fontSize: 20,
  },

  homeLabel: {
    color: colors.navy,
    fontSize: 13,
    fontWeight: '700',
    marginLeft: -12,
  },

  footer: {
    marginTop: 'auto',
    padding: 22,
    borderTopWidth: 1,
    borderColor: colors.border,
  },

  footerText: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },

  version: {
    color: colors.subText,
    fontSize: 10,
    marginTop: 6,
  },
});
