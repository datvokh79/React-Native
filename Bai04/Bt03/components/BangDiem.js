
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Line, Text as SvgText } from 'react-native-svg';

import mauSac from '../utils/mauSac';

export default function BangDiem({ duLieu = [] }) {
  const chieuRong = 320;
  const chieuCao = 205;
  const leTrai = 30;
  const leTren = 15;
  const chieuBieuDo = 155;
  const chieuCot = 25;

  const mauCot = [
    mauSac.xanhNgoc,
    mauSac.xanhDuong,
    mauSac.tim,
    mauSac.xanhLa,
    mauSac.canhBao,
  ];

  const duLieuHopLe = duLieu.filter(
    (item) => Number(item.diemTrungBinh) > 0
  );

  if (duLieuHopLe.length === 0) {
    return (
      <View style={styles.rong}>
        <Text style={styles.chuRong}>
          Chưa có dữ liệu điểm để hiển thị biểu đồ.
        </Text>
      </View>
    );
  }

  const khoangCot = (chieuRong - leTrai - 10) / duLieuHopLe.length;

  return (
    <View style={styles.container}>
      <Svg width="100%" height={chieuCao} viewBox={`0 0 ${chieuRong} ${chieuCao}`}>
        {[0, 2.5, 5, 7.5, 10].map((moc) => {
          const y = leTren + chieuBieuDo - (moc / 10) * chieuBieuDo;

          return (
            <React.Fragment key={moc}>
              <Line
                x1={leTrai}
                y1={y}
                x2={chieuRong}
                y2={y}
                stroke="#E7EDF4"
                strokeWidth="1"
              />
              <SvgText
                x="4"
                y={y + 4}
                fontSize="9"
                fill="#78879A"
              >
                {moc}
              </SvgText>
            </React.Fragment>
          );
        })}

        {duLieuHopLe.map((item, index) => {
          const diem = Math.max(
            0,
            Math.min(10, Number(item.diemTrungBinh))
          );

          const caoCot = (diem / 10) * chieuBieuDo;
          const x = leTrai + index * khoangCot + (khoangCot - chieuCot) / 2;
          const y = leTren + chieuBieuDo - caoCot;

          return (
            <React.Fragment key={`${item.name}-${index}`}>
              <Rect
                x={x}
                y={y}
                width={chieuCot}
                height={caoCot}
                rx="5"
                fill={mauCot[index % mauCot.length]}
              />

              <SvgText
                x={x + chieuCot / 2}
                y={y - 6}
                fontSize="9"
                fontWeight="bold"
                fill="#1E293B"
                textAnchor="middle"
              >
                {diem.toFixed(1)}
              </SvgText>

              <SvgText
                x={x + chieuCot / 2}
                y={leTren + chieuBieuDo + 16}
                fontSize="9"
                fill="#78879A"
                textAnchor="middle"
              >
                {item.name.length > 9
                  ? `${item.name.slice(0, 8)}…`
                  : item.name}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>

      <Text style={styles.chuThich}>Điểm trung bình trên thang điểm 10</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  chuThich: {
    color: mauSac.chuPhu,
    fontSize: 10,
    marginTop: 4,
  },
  rong: {
    minHeight: 150,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chuRong: {
    fontSize: 11,
    color: mauSac.chuPhu,
    textAlign: 'center',
  },
});
