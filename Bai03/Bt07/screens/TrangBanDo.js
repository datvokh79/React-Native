import React from 'react';
import {
  View,
  Text,
  Alert,
  StyleSheet,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import BanDo from '../components/BanDo';
import NutBam from '../components/NutBam';

import { mau } from '../utils/mauSac';
import { km, thoiGian, gio } from '../utils/dinhDang';

export default function TrangBanDo({ gps }) {
  const {
    viTri,
    dangGhi,
    diem,
    tong,
    bayGio,
    batDau,
    quyen,
    xinQuyen,
    batDauGhi,
    ketThuc,
  } = gps;

  const c = viTri?.coords;
  const gpsSanSang = quyen === 'granted' && !!c;

  // Các thông số GPS hiển thị trên giao diện
  const thongSo = [
    {
      nhan: 'Vĩ độ',
      giaTri: c?.latitude?.toFixed(5),
    },
    {
      nhan: 'Kinh độ',
      giaTri: c?.longitude?.toFixed(5),
    },
    {
      nhan: 'Chính xác',
      giaTri: c?.accuracy != null
        ? `± ${Math.round(c.accuracy)} m`
        : null,
    },
  ];

  // Sao chép tọa độ hiện tại
  const saoChep = async () => {
    if (!c) return;

    await Clipboard.setStringAsync(
      `${c.latitude}, ${c.longitude}`
    );

    Alert.alert('Đã sao chép tọa độ');
  };

  // Xác nhận kết thúc và lưu hành trình
  const xacNhanKetThuc = () => {
    Alert.alert(
      'Kết thúc hành trình?',
      'Hành trình sẽ được lưu vào lịch sử.',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Lưu',
          onPress: ketThuc,
        },
      ]
    );
  };

  // Xử lý nút hành trình theo trạng thái GPS
  const xuLyNut = () => {
    if (dangGhi) {
      xacNhanKetThuc();
    } else if (c) {
      batDauGhi();
    } else {
      xinQuyen();
    }
  };

  return (
    <View style={styles.container}>
      {/* Khu vực bản đồ */}
      <View style={styles.khuVucBanDo}>
        <BanDo
          viTri={viTri}
          diem={diem}
        />

        {/* Nhãn thương hiệu trên bản đồ */}
        <View style={styles.nhanBanDo}>
          <Text style={styles.tenUngDung}>
            {dangGhi
              ? '🔴  Đang ghi hành trình'
              : '🌊  CoastTrack'}
          </Text>
        </View>
      </View>

      {/* Bảng điều khiển phía dưới */}
      <View style={styles.bangDieuKhien}>
        <View style={styles.nhanGPS}>
          <Text style={styles.chuGPS}>
            {gpsSanSang
              ? '● GPS sẵn sàng'
              : '○ Chờ vị trí GPS'}
          </Text>
        </View>

        {/* Thống kê khi đang ghi */}
        {dangGhi && (
          <View>
            <Text style={styles.chuPhu}>
              Tổng quãng đường
            </Text>

            <Text style={styles.quangDuong}>
              {km(tong)}
            </Text>

            <Text style={styles.chuPhu}>
              Thời gian: {thoiGian(bayGio - batDau)}
            </Text>
          </View>
        )}

        {/* Các thông số GPS */}
        <View style={styles.hangThongSo}>
          {thongSo.map(({ nhan, giaTri }) => (
            <View
              key={nhan}
              style={styles.theThongSo}
            >
              <Text style={styles.giaTri}>
                {giaTri ?? '—'}
              </Text>

              <Text style={styles.nhanThongSo}>
                {nhan}
              </Text>
            </View>
          ))}
        </View>

        {/* Thời gian cập nhật và sao chép */}
        {c && (
          <>
            <Text style={styles.thoiGianCapNhat}>
              Cập nhật: {gio(viTri.timestamp)}
            </Text>

            <Text
              onPress={saoChep}
              style={styles.nutSaoChep}
            >
              Sao chép tọa độ
            </Text>
          </>
        )}

        {/* Nút điều khiển hành trình */}
        <NutBam
          text={
            dangGhi
              ? 'Kết thúc hành trình'
              : c
                ? 'Bắt đầu hành trình'
                : 'Bật vị trí GPS'
          }
          icon={
            dangGhi
              ? 'stop'
              : c
                ? 'play'
                : 'location'
          }
          doMau={dangGhi}
          onPress={xuLyNut}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: mau.nen,
  },

  khuVucBanDo: {
    flex: 1,
    minHeight: 180,
    position: 'relative',
    overflow: 'hidden',
  },

  nhanBanDo: {
    position: 'absolute',
    top: 14,
    left: 16,
    backgroundColor: mau.trang,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    elevation: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  tenUngDung: {
    color: mau.tim,
    fontSize: 15,
    fontWeight: '700',
  },

  bangDieuKhien: {
    backgroundColor: mau.trang,
    padding: 16,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderTopColor: mau.vien,
    gap: 10,
  },

  nhanGPS: {
    alignSelf: 'flex-start',
    backgroundColor: mau.timNhat,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  chuGPS: {
    color: mau.tim,
    fontSize: 13,
    fontWeight: '600',
  },

  chuPhu: {
    color: mau.phu,
    fontSize: 13,
  },

  quangDuong: {
    color: mau.tim,
    fontSize: 30,
    fontWeight: 'bold',
  },

  hangThongSo: {
    flexDirection: 'row',
    gap: 8,
  },

  theThongSo: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: mau.nen,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 4,
  },

  giaTri: {
    color: mau.chu,
    fontSize: 15,
    fontWeight: '700',
  },

  nhanThongSo: {
    color: mau.phu,
    fontSize: 12,
    marginTop: 4,
  },

  thoiGianCapNhat: {
    color: mau.phu,
    fontSize: 12,
  },

  nutSaoChep: {
    color: mau.tim,
    fontSize: 13,
    fontWeight: '600',
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
});