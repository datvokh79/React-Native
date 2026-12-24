import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Animated,
  Easing,
  StyleSheet,
} from 'react-native';

import Svg, {
  Circle,
  Line,
  G,
  Polygon,
  Path,
  Defs,
  LinearGradient,
  RadialGradient,
  Stop,
} from 'react-native-svg';

import { mau } from './GiaoDien';

export default function LoPhanUng({ online }) {
  const [kichThuoc, setKichThuoc] = useState(0);

  const xoayNgoai = useRef(new Animated.Value(0)).current;
  const xoayTrong = useRef(new Animated.Value(0)).current;
  const nhipSang = useRef(new Animated.Value(0)).current;

  const mauLoi = online ? mau.cyan : mau.do;

  useEffect(() => {
    const taoVongXoay = (giaTri, thoiLuong) =>
      Animated.loop(
        Animated.timing(giaTri, {
          toValue: 1,
          duration: thoiLuong,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      );

    const vongNgoai = taoVongXoay(xoayNgoai, 26000);
    const vongTrong = taoVongXoay(xoayTrong, 18000);

    const phatSang = Animated.loop(
      Animated.sequence([
        Animated.timing(nhipSang, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(nhipSang, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );

    vongNgoai.start();
    vongTrong.start();
    phatSang.start();

    return () => {
      vongNgoai.stop();
      vongTrong.stop();
      phatSang.stop();
    };
  }, []);

  const gocNgoai = xoayNgoai.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const gocTrong = xoayTrong.interpolate({
    inputRange: [0, 1],
    outputRange: ['360deg', '0deg'],
  });

  const doSang = nhipSang.interpolate({
    inputRange: [0, 1],
    outputRange: [0.8, 1],
  });

  const kichThuocLop = {
    width: kichThuoc,
    height: kichThuoc,
  };

  return (
    <View
      style={styles.khung}
      onLayout={(e) => {
        setKichThuoc(e.nativeEvent.layout.width);
      }}
    >
      {kichThuoc > 0 && (
        <>
          {/* Lớp 1: Nền và thước đo HUD */}
          <View style={[styles.lop, kichThuocLop]}>
            <Svg
              width={kichThuoc}
              height={kichThuoc}
              viewBox="0 0 320 320"
            >
              <Defs>
                <RadialGradient
                  id="anhSangNen"
                  cx="50%"
                  cy="50%"
                  rx="50%"
                  ry="50%"
                >
                  <Stop offset="0" stopColor={mauLoi}
                    stopOpacity="0.45" />
                  <Stop offset="0.55" stopColor={mauLoi}
                    stopOpacity="0.15" />
                  <Stop offset="1" stopColor={mauLoi}
                    stopOpacity="0" />
                </RadialGradient>
              </Defs>

              <Circle cx="160" cy="160" r="155"
                fill="url(#anhSangNen)" />

              {[149, 141, 132, 110, 102, 80].map((r) => (
                <Circle key={r}
                  cx="160" cy="160" r={r}
                  fill="none"
                  stroke={mauLoi}
                  strokeWidth="1"
                  opacity="0.3"
                />
              ))}

              {Array.from({ length: 96 }).map((_, i) => (
                <Line key={i}
                  x1="160" y1="11"
                  x2="160"
                  y2={i % 4 === 0 ? 24 : 17}
                  stroke={mauLoi}
                  strokeWidth={i % 4 === 0 ? 2 : 1}
                  opacity={i % 4 === 0 ? 1 : 0.4}
                  transform={`rotate(${i * 3.75} 160 160)`}
                />
              ))}

              {[0, 90, 180, 270].map((goc) => (
                <Path key={goc}
                  d="M150 5 H170 M160 1 V10"
                  stroke={mauLoi}
                  strokeWidth="2"
                  transform={`rotate(${goc} 160 160)`}
                />
              ))}
            </Svg>
          </View>

          {/* Lớp 2: Vòng năng lượng xoay */}
          <Animated.View
            pointerEvents="none"
            style={[
              styles.lop,
              kichThuocLop,
              { transform: [{ rotate: gocNgoai }] },
            ]}
          >
            <Svg
              width={kichThuoc}
              height={kichThuoc}
              viewBox="0 0 320 320"
            >
              {[0, 120, 240].map((goc) => (
                <G key={goc}
                  rotation={goc}
                  origin="160,160"
                >
                  <Path
                    d="M160 32 A128 128 0 0 1 270.85 96"
                    fill="none"
                    stroke={mauLoi}
                    strokeWidth="12"
                    opacity="0.25"
                  />
                  <Path
                    d="M160 32 A128 128 0 0 1 270.85 96"
                    fill="none"
                    stroke={mauLoi}
                    strokeWidth="4"
                  />
                  <Path
                    d="M160 43 A117 117 0 0 1 261.3 101.5"
                    fill="none"
                    stroke="#D7FAFF"
                    strokeWidth="2"
                  />
                </G>
              ))}

              {Array.from({ length: 24 }).map((_, i) => (
                <Polygon key={i}
                  points="155,49 165,49 169,60 151,60"
                  fill={i % 3 === 0 ? mauLoi : mau.vien}
                  transform={`rotate(${i * 15} 160 160)`}
                />
              ))}
            </Svg>
          </Animated.View>

          {/* Lớp 3: Vòng cơ khí xoay ngược */}
          <Animated.View
            pointerEvents="none"
            style={[
              styles.lop,
              kichThuocLop,
              { transform: [{ rotate: gocTrong }] },
            ]}
          >
            <Svg
              width={kichThuoc}
              height={kichThuoc}
              viewBox="0 0 320 320"
            >
              {[0, 90, 180, 270].map((goc) => (
                <G key={goc}
                  rotation={goc}
                  origin="160,160"
                >
                  <Path
                    d="M160 66 A94 94 0 0 1 226.5 93.5"
                    fill="none"
                    stroke={mauLoi}
                    strokeWidth="6"
                  />
                  <Path
                    d="M160 76 A84 84 0 0 1 219.4 100.6"
                    fill="none"
                    stroke={mauLoi}
                    strokeWidth="2"
                    opacity="0.6"
                  />
                </G>
              ))}
            </Svg>
          </Animated.View>

          {/* Lớp 4: Lõi tam giác cố định */}
          <Animated.View
            pointerEvents="none"
            style={[
              styles.lop,
              kichThuocLop,
              { opacity: doSang },
            ]}
          >
            <Svg
              width={kichThuoc}
              height={kichThuoc}
              viewBox="0 0 320 320"
            >
              <Defs>
                <LinearGradient
                  id="kimLoai"
                  x1="0%" y1="0%"
                  x2="100%" y2="100%"
                >
                  <Stop offset="0" stopColor="#B6F4FF" />
                  <Stop offset="0.45" stopColor="#32738C" />
                  <Stop offset="1" stopColor="#0B1D30" />
                </LinearGradient>

                <LinearGradient
                  id="loiNangLuong"
                  x1="0%" y1="0%"
                  x2="0%" y2="100%"
                >
                  <Stop offset="0" stopColor="#FFFFFF" />
                  <Stop offset="0.4" stopColor={mauLoi} />
                  <Stop offset="1" stopColor={mauLoi} />
                </LinearGradient>
              </Defs>

              <Circle
                cx="160" cy="160" r="74"
                fill={mau.nen}
                stroke={mauLoi}
                strokeWidth="2"
              />

              <Circle
                cx="160" cy="160" r="67"
                fill="#102A3B"
                stroke="url(#kimLoai)"
                strokeWidth="4"
              />

              <Polygon
                points="160,87 223,123 223,197 160,233 97,197 97,123"
                fill="#0B1D30"
                stroke="url(#kimLoai)"
                strokeWidth="4"
              />

              <Polygon
                points="160,97 214,128 214,192 160,223 106,192 106,128"
                fill="#102D42"
                stroke={mauLoi}
                strokeWidth="1.5"
              />

              {/* Viền sáng quanh tam giác */}
              <Polygon
                points="109,126 211,126 160,215"
                fill={mauLoi}
                opacity="0.35"
              />

              <Polygon
                points="115,132 205,132 160,207"
                fill="#071522"
                stroke={mauLoi}
                strokeWidth="3"
              />

              {/* Nguồn năng lượng trung tâm */}
              <Polygon
                points="126,139 194,139 160,197"
                fill="url(#loiNangLuong)"
                stroke="#E3FAFF"
                strokeWidth="2"
              />

              <Path
                d="M135 145 H185 L160 188 Z"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
              />

              <Polygon
                points="160,151 175,157 160,180 145,157"
                fill="#FFFFFF"
              />

              {[0, 120, 240].map((goc) => (
                <Path key={goc}
                  d="M151 91 H169 L174 101 H146 Z"
                  fill={mauLoi}
                  transform={`rotate(${goc} 160 160)`}
                />
              ))}
            </Svg>
          </Animated.View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  khung: {
    width: '100%',
    aspectRatio: 1,
    maxWidth: 340,
    alignSelf: 'center',
    position: 'relative',
    overflow: 'hidden',
  },

  lop: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});