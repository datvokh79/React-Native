
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import colors from '../styles/colors';

import HomeScreen from '../screens/HomeScreen';
import FavoriteScreen from '../screens/FavoriteScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const tabIcons = {
  Home: '⌂',
  Favorite: '♡',
  Profile: '◎',
};

export default function TabNavigator({
  favorites,
  toggleFavorite,
}) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.ocean,
        tabBarInactiveTintColor: colors.subText,
        tabBarStyle: {
          height: 65,
          paddingTop: 8,
          paddingBottom: 8,
          backgroundColor: colors.white,
          borderTopColor: colors.border,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
        },
        tabBarIcon: ({ color }) => (
          <Text style={{ fontSize: 23, color }}>
            {tabIcons[route.name]}
          </Text>
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        options={{ title: 'Trang chủ' }}
      >
        {(props) => (
          <HomeScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Favorite"
        options={{ title: 'Yêu thích' }}
      >
        {(props) => (
          <FavoriteScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Profile"
        options={{ title: 'Cá nhân' }}
      >
        {(props) => (
          <ProfileScreen
            {...props}
            favorites={favorites}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
