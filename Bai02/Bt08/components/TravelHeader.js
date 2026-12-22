
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../styles/colors';

export default function TravelHeader({ onMenuPress, subtitle }) {
  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <Text style={styles.logo}>W.</Text>
        <View>
          <Text style={styles.title}>WONDER ISLAND</Text>
          <Text style={styles.subtitle}>
            {subtitle || 'DISCOVER THE MAGIC'}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={onMenuPress}
        activeOpacity={0.7}
      >
        <Text style={styles.menuIcon}>☰</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 16,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.ocean,
    color: colors.white,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 23,
    fontWeight: 'bold',
  },
  title: {
    color: colors.navy,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  subtitle: {
    color: colors.subText,
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 3,
  },
  menuButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  menuIcon: {
    fontSize: 22,
    color: colors.navy,
  },
});
