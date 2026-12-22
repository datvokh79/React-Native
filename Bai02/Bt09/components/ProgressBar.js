
import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

export default function ProgressBar({ current, total }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: current / total,
      duration: 450,
      useNativeDriver: false,
    }).start();
  }, [current, total]);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>TIẾN ĐỘ HỌC</Text>
        <Text style={styles.count}>{current}/{total} thẻ</Text>
      </View>

      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9,
  },
  title: {
    color: '#89859B',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  count: {
    color: '#7761AD',
    fontSize: 12,
    fontWeight: '900',
  },
  track: {
    height: 11,
    backgroundColor: '#EAE2FF',
    borderRadius: 20,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#BCA5EC',
    borderRadius: 20,
  },
});
