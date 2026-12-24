import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, {
  Circle,
  G,
  Line,
  Polygon,
  Rect,
  Path,
} from 'react-native-svg';

// Họa tiết hình học nhiều lớp
export function MatHoaVan({
  mau = '#C6A15B',
  kichThuoc = 260,
  doMo = 0.3,
}) {
  const diemSao = Array.from(
    { length: 32 },
    (_, i) => {
      const goc = (i * Math.PI) / 16 - Math.PI / 2;
      const r = i % 2 === 0 ? 46 : 17;

      return `${100 + r * Math.cos(goc)},${
        100 + r * Math.sin(goc)
      }`;
    }
  ).join(' ');

  return (
    <Svg
      width={kichThuoc}
      height={kichThuoc}
      viewBox="0 0 200 200"
    >
      <G
        stroke={mau}
        fill="none"
        opacity={doMo}
      >
        {[48, 53, 59, 65, 72, 80, 86, 94, 98]
          .map((r) => (
            <Circle
              key={r}
              cx="100"
              cy="100"
              r={r}
              strokeWidth="0.8"
            />
          ))}

        {Array.from({ length: 48 }, (_, i) => (
          <G
            key={i}
            rotation={i * 7.5}
            origin="100, 100"
          >
            <Line
              x1="100"
              y1="7"
              x2="100"
              y2="14"
              strokeWidth="1"
            />

            <Polygon
              points="100,22 104,29 100,35 96,29"
              strokeWidth="0.8"
            />

            <Line
              x1="100"
              y1="41"
              x2="100"
              y2="47"
              strokeWidth="0.8"
            />
          </G>
        ))}

        {Array.from({ length: 32 }, (_, i) => (
          <G
            key={i}
            rotation={i * 11.25}
            origin="100, 100"
          >
            <Path
              d="M100 49 Q110 60 100 72 Q90 60 100 49"
              strokeWidth="0.8"
            />
          </G>
        ))}

        <Polygon
          points={diemSao}
          strokeWidth="1.2"
        />

        <Circle
          cx="100"
          cy="100"
          r="10"
          strokeWidth="1"
        />
      </G>
    </Svg>
  );
}

// Lớp nền hoa văn, không cản thao tác bấm
export function NenHoaVan({
  bia = false,
}) {
  const mau = bia ? '#C6A15B' : '#7895A6';

  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
    >
      <View style={styles.gocTren}>
        <MatHoaVan
          mau={mau}
          kichThuoc={240}
          doMo={bia ? 0.16 : 0.18}
        />
      </View>

      <View style={styles.gocDuoi}>
        <MatHoaVan
          mau={mau}
          kichThuoc={330}
          doMo={bia ? 0.23 : 0.18}
        />
      </View>

      <View
        style={[
          styles.vienNgoai,
          { borderColor: mau },
        ]}
      />

      <View
        style={[
          styles.vienTrong,
          { borderColor: mau },
        ]}
      />
    </View>
  );
}

// Biểu tượng học thuật riêng của ứng dụng
export function BieuTuongHocThuat({
  kichThuoc = 110,
}) {
  return (
    <Svg
      width={kichThuoc}
      height={kichThuoc}
      viewBox="0 0 120 120"
    >
      <G
        stroke="#C6A15B"
        fill="none"
        strokeWidth="1.5"
      >
        <Circle cx="60" cy="60" r="43" />
        <Circle cx="60" cy="60" r="38" />

        <Polygon
          points="29,52 60,36 91,52 60,68"
          fill="#C6A15B"
        />

        <Path
          d="M40 61 L40 76 Q60 88 80 76 L80 61"
        />

        <Path
          d="M90 53 L90 76"
          strokeWidth="2"
        />

        <Circle
          cx="90"
          cy="78"
          r="3"
          fill="#C6A15B"
        />

        {Array.from({ length: 24 }, (_, i) => (
          <G
            key={i}
            rotation={i * 15}
            origin="60, 60"
          >
            <Line
              x1="60"
              y1="9"
              x2="60"
              y2="13"
            />
          </G>
        ))}
      </G>
    </Svg>
  );
}

const styles = StyleSheet.create({
  gocTren: {
    position: 'absolute',
    top: -95,
    right: -95,
  },
  gocDuoi: {
    position: 'absolute',
    bottom: -100,
    left: -100,
  },
  vienNgoai: {
    ...StyleSheet.absoluteFillObject,
    margin: 8,
    borderWidth: 1,
    borderRadius: 12,
    opacity: 0.45,
  },
  vienTrong: {
    ...StyleSheet.absoluteFillObject,
    margin: 13,
    borderWidth: 0.6,
    borderRadius: 10,
    opacity: 0.3,
  },
});