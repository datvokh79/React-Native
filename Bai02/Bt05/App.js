import React, { useState, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Animated,
} from 'react-native';

// Nhập các component
import ProgressCard from './components/ProgressCard';
import ActionButton from './components/ActionButton';
import AnimatedMessage from './components/AnimatedMessage';

// Nhập dữ liệu và bảng màu
import mauSac from './styles/mauSac';
import nhiemVu from './data/nhiemVu';

export default function App() {

  // Trạng thái nhiệm vụ
  const [trangThai, setTrangThai] = useState('sanSang');

  // Thông tin người chơi
  const [capDo, setCapDo] = useState(1);
  const [kinhNghiem, setKinhNghiem] = useState(450);

  // Trạng thái hiển thị thông báo
  const [hienThongBao, setHienThongBao] = useState(false);

  // Điều khiển hiệu ứng thẻ nhiệm vụ
  const kichThuocThe = useRef(
    new Animated.Value(1)
  ).current;

  // Tính tiến độ nhiệm vụ
  const tienDo = {
    sanSang: 0,
    dangLam: 50,
    hoanThanh: 100,
  }[trangThai];

  // Bắt đầu nhiệm vụ
  const batDauNhiemVu = () => {

    if (trangThai !== 'sanSang') {
      return;
    }

    setTrangThai('dangLam');

    // Tạo hiệu ứng phóng to thẻ nhiệm vụ
    Animated.sequence([

      Animated.spring(kichThuocThe, {
        toValue: 1.04,
        friction: 4,
        useNativeDriver: true,
      }),

      Animated.spring(kichThuocThe, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),

    ]).start();

  };

  // Hoàn thành nhiệm vụ
  const hoanThanhNhiemVu = () => {

    if (trangThai !== 'dangLam') {
      return;
    }

    setTrangThai('hoanThanh');

    // Cộng điểm kinh nghiệm sau khi hoàn thành
    const kinhNghiemMoi = kinhNghiem + nhiemVu.phanThuong;

    // Kiểm tra điều kiện thăng cấp
    if (kinhNghiemMoi >= 500) {

      setCapDo(capDo + 1);
      setKinhNghiem(kinhNghiemMoi - 500);

    } else {

      setKinhNghiem(kinhNghiemMoi);

    }

    // Hiển thị thông báo hoàn thành
    setHienThongBao(true);

  };

  // Xử lý nút hành động
  const xuLyHanhDong = () => {

    if (trangThai === 'sanSang') {

      batDauNhiemVu();

    } else if (trangThai === 'dangLam') {

      hoanThanhNhiemVu();

    }

  };

  // Nội dung nút theo trạng thái
  const noiDungNut = {
    sanSang: 'BẮT ĐẦU HÀNH TRÌNH',
    dangLam: 'HOÀN THÀNH NHIỆM VỤ',
    hoanThanh: 'NHIỆM VỤ ĐÃ HOÀN THÀNH',
  };

  // Nội dung trạng thái người chơi
  const noiDungTrangThai = {
    sanSang: 'SẴN SÀNG CHO THỬ THÁCH MỚI',
    dangLam: 'ĐANG THỰC HIỆN NHIỆM VỤ',
    hoanThanh: 'ĐÃ CHINH PHỤC NHIỆM VỤ',
  };

  return (

    <View style={styles.container}>

      <StatusBar
        barStyle="light-content"
        backgroundColor={mauSac.nenChinh}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* Phần đầu trang */}

        <View style={styles.header}>

          <View>
            <Text style={styles.logo}>
              LEVEL<Text style={styles.logoAccent}> UP.</Text>
            </Text>

            <Text style={styles.slogan}>
              TIẾN BỘ CỦA BẠN. SỨC MẠNH CỦA BẠN.
            </Text>
          </View>

          <View style={styles.menuButton}>
            <Text style={styles.menuIcon}>
              ⋮
            </Text>
          </View>

        </View>

        {/* Khu vực hồ sơ người chơi */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            THÔNG TIN NGƯỜI CHƠI
          </Text>

          <Text style={styles.sectionNumber}>
            01 / HỒ SƠ
          </Text>
        </View>

        <ProgressCard
          level={capDo}
          xp={kinhNghiem}
          maxXp={500}
          progress={(kinhNghiem / 500) * 100}
          status={noiDungTrangThai[trangThai]}
        />

        {/* Khu vực nhiệm vụ */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            THỬ THÁCH HIỆN TẠI
          </Text>

          <Text style={styles.sectionNumber}>
            NHIỆM VỤ HẰNG NGÀY
          </Text>
        </View>

        <Animated.View
          style={{
            transform: [
              { scale: kichThuocThe },
            ],
          }}
        >

          <View style={styles.missionCard}>

            <View style={styles.missionTop}>

              <Text style={styles.questCode}>
                NHIỆM VỤ #{nhiemVu.ma}
              </Text>

              <View style={styles.questBadge}>
                <Text style={styles.questBadgeText}>
                  {trangThai === 'hoanThanh'
                    ? 'HOÀN TẤT'
                    : 'THÔNG THƯỜNG'}
                </Text>
              </View>

            </View>

            <Text style={styles.missionTitle}>
              {nhiemVu.tieuDe}
            </Text>

            <Text style={styles.missionDescription}>
              {nhiemVu.moTa}
            </Text>

            <View style={styles.divider} />

            {/* Thanh tiến độ nhiệm vụ */}

            <View style={styles.missionProgressHeader}>

              <Text style={styles.missionProgressTitle}>
                TIẾN ĐỘ NHIỆM VỤ
              </Text>

              <Text style={styles.missionProgressValue}>
                {tienDo}%
              </Text>

            </View>

            <View style={styles.missionProgressBackground}>

              <View
                style={[
                  styles.missionProgressFill,
                  {
                    width: `${tienDo}%`,
                  },
                ]}
              />

            </View>

            {/* Nút hành động */}

            <ActionButton
              title={noiDungNut[trangThai]}
              onPress={xuLyHanhDong}
              disabled={trangThai === 'hoanThanh'}
            />

          </View>

        </Animated.View>

        {/* Khu vực phần thưởng */}

        <View style={styles.rewardCard}>

          <View style={styles.rewardIcon}>
            <Text style={styles.rewardIconText}>
              🗝️
            </Text>
          </View>

          <View style={styles.rewardInfo}>
            <Text style={styles.rewardTitle}>
              PHẦN THƯỞNG HẰNG NGÀY
            </Text>

            <Text style={styles.rewardDescription}>
              Hoàn thành thử thách để nhận điểm
            </Text>
          </View>

          <Text style={styles.rewardPoint}>
            +100 XP
          </Text>

        </View>

        {/* Thông báo hoàn thành nhiệm vụ */}

        <AnimatedMessage
          visible={hienThongBao}
          level={capDo}
        />

        {/* Chân trang */}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            LEVEL UP © 2026
          </Text>

          <Text style={styles.footerText}>
            KHÔNG NGỪNG TIẾN BỘ
          </Text>
        </View>

      </ScrollView>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: mauSac.nenChinh,
  },

  content: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 35,
  },

  logo: {
    color: mauSac.trang,
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: 2,
  },

  logoAccent: {
    color: mauSac.vang,
  },

  slogan: {
    color: mauSac.chuPhu,
    fontSize: 8,
    letterSpacing: 1,
    marginTop: 5,
  },

  menuButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: mauSac.nenThe,
    borderWidth: 1,
    borderColor: mauSac.vien,
    justifyContent: 'center',
    alignItems: 'center',
  },

  menuIcon: {
    color: mauSac.vang,
    fontSize: 25,
    fontWeight: 'bold',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  sectionTitle: {
    color: mauSac.trang,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },

  sectionNumber: {
    color: mauSac.chuPhu,
    fontSize: 8,
  },

  missionCard: {
    backgroundColor: mauSac.nenThe,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: mauSac.vien,
    padding: 20,
  },

  missionTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  questCode: {
    color: mauSac.tim,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  questBadge: {
    backgroundColor: '#342B40',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },

  questBadgeText: {
    color: mauSac.vang,
    fontSize: 8,
    fontWeight: 'bold',
  },

  missionTitle: {
    color: mauSac.trang,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 25,
  },

  missionDescription: {
    color: mauSac.chuPhu,
    fontSize: 12,
    marginTop: 8,
  },

  divider: {
    height: 1,
    backgroundColor: mauSac.vien,
    marginVertical: 22,
  },

  missionProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  missionProgressTitle: {
    color: mauSac.chuPhu,
    fontSize: 9,
    fontWeight: 'bold',
  },

  missionProgressValue: {
    color: mauSac.vangSang,
    fontSize: 11,
    fontWeight: 'bold',
  },

  missionProgressBackground: {
    height: 7,
    backgroundColor: mauSac.nenPhu,
    borderRadius: 10,
    overflow: 'hidden',
  },

  missionProgressFill: {
    height: '100%',
    backgroundColor: mauSac.tim,
    borderRadius: 10,
  },

  rewardCard: {
    backgroundColor: mauSac.nenThe,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: mauSac.vien,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },

  rewardIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#30283C',
    justifyContent: 'center',
    alignItems: 'center',
  },

  rewardIconText: {
    color: mauSac.vangSang,
    fontSize: 24,
  },

  rewardInfo: {
    flex: 1,
    marginLeft: 12,
  },

  rewardTitle: {
    color: mauSac.trang,
    fontSize: 9,
    fontWeight: '900',
  },

  rewardDescription: {
    color: mauSac.chuPhu,
    fontSize: 9,
    marginTop: 5,
  },

  rewardPoint: {
    color: mauSac.vangSang,
    fontSize: 11,
    fontWeight: '900',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 35,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: mauSac.vien,
  },

  footerText: {
    color: mauSac.chuPhu,
    fontSize: 8,
    letterSpacing: 0.5,
  },

});