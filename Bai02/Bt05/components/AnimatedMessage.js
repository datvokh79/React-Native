import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';

import mauSac from '../styles/mauSac';

const AnimatedMessage = ({
  visible,
  level,
}) => {

  // Các giá trị điều khiển hiệu ứng
  const viTri = useRef(
    new Animated.Value(100)
  ).current;

  const doMo = useRef(
    new Animated.Value(0)
  ).current;

  const kichThuoc = useRef(
    new Animated.Value(0.8)
  ).current;

  // Chạy hiệu ứng khi thông báo xuất hiện
  useEffect(() => {

    if (visible) {

      Animated.parallel([

        Animated.spring(viTri, {
          toValue: 0,
          friction: 7,
          useNativeDriver: true,
        }),

        Animated.timing(doMo, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),

        Animated.spring(kichThuoc, {
          toValue: 1,
          friction: 5,
          useNativeDriver: true,
        }),

      ]).start();

    } else {

      viTri.setValue(100);
      doMo.setValue(0);
      kichThuoc.setValue(0.8);

    }

  }, [visible]);

  if (!visible) {
    return null;
  }

  return (

    <Animated.View
      style={[
        styles.overlay,
        {
          opacity: doMo,

          transform: [
            { translateY: viTri },
            { scale: kichThuoc },
          ],
        },
      ]}
    >

      <View style={styles.iconCircle}>
        <Text style={styles.icon}>
          🏆
        </Text>
      </View>

      <Text style={styles.title}>
        NHIỆM VỤ HOÀN THÀNH
      </Text>

      <Text style={styles.subtitle}>
        CHÚC MỪNG BẠN ĐÃ CHINH PHỤC
      </Text>

      <View style={styles.reward}>
        <Text style={styles.rewardText}>
          +100 XP
        </Text>
      </View>

      <Text style={styles.levelUp}>
        THĂNG CẤP!
      </Text>

      <Text style={styles.levelNumber}>
        CẤP {String(level).padStart(2, '0')}
      </Text>

      <Text style={styles.description}>
        Hành trình của bạn vẫn tiếp tục.
      </Text>

    </Animated.View>

  );
};

const styles = StyleSheet.create({

  overlay: {
    backgroundColor: '#201B2D',
    borderWidth: 1,
    borderColor: mauSac.vang,
    borderRadius: 24,
    padding: 25,
    alignItems: 'center',
    marginTop: 20,
  },

  iconCircle: {
    width: 55,
    height: 55,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: mauSac.vang,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: '#352B3D',
  },

  icon: {
    fontSize: 30,
    color: mauSac.vangSang,
  },

  title: {
    color: mauSac.vangSang,
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },

  subtitle: {
    color: mauSac.chuPhu,
    fontSize: 9,
    marginTop: 8,
    textAlign: 'center',
  },

  reward: {
    backgroundColor: '#393047',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 20,
  },

  rewardText: {
    color: mauSac.vangSang,
    fontWeight: '900',
    fontSize: 19,
  },

  levelUp: {
    color: mauSac.tim,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 3,
    marginTop: 20,
  },

  levelNumber: {
    color: mauSac.vangSang,
    fontSize: 35,
    fontWeight: '900',
    marginTop: 5,
  },

  description: {
    color: mauSac.chuPhu,
    fontSize: 11,
    marginTop: 10,
    textAlign: 'center',
  },

});

export default AnimatedMessage;