import React, { useRef } from 'react';

import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';

import mauSac from '../styles/mauSac';

const ActionButton = ({
  title,
  onPress,
  disabled,
}) => {

  // Tạo giá trị điều khiển kích thước nút
  const kichThuoc = useRef(
    new Animated.Value(1)
  ).current;

  // Xử lý hiệu ứng khi nhấn nút
  const xuLyNhan = () => {

    Animated.sequence([
      Animated.timing(kichThuoc, {
        toValue: 0.94,
        duration: 100,
        useNativeDriver: true,
      }),

      Animated.spring(kichThuoc, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();

    onPress();
  };

  return (
    <Animated.View
      style={{
        transform: [
          { scale: kichThuoc },
        ],
      }}
    >

      <TouchableOpacity
        activeOpacity={0.85}
        disabled={disabled}
        onPress={xuLyNhan}
        style={[
          styles.button,
          disabled && styles.disabled,
        ]}
      >

        <Text style={styles.buttonText}>
          {title}
        </Text>

        <Text style={styles.arrow}>
          →
        </Text>

      </TouchableOpacity>

    </Animated.View>
  );
};

const styles = StyleSheet.create({

  button: {
    height: 58,
    backgroundColor: mauSac.vang,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },

  disabled: {
    opacity: 0.5,
  },

  buttonText: {
    color: '#17141D',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },

  arrow: {
    color: '#17141D',
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 12,
  },

});

export default ActionButton;