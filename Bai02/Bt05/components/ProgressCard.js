import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';

import mauSac from '../styles/mauSac';

const ProgressCard = ({
  level,
  xp,
  maxXp,
  progress,
  status,
}) => {

  // Hiệu ứng thanh kinh nghiệm
  const tienDoDong = useRef(
    new Animated.Value(0)
  ).current;

  // Hiệu ứng phóng to huy hiệu
  const kichThuocHuyHieu = useRef(
    new Animated.Value(1)
  ).current;

  // Cập nhật thanh kinh nghiệm
  useEffect(() => {
    Animated.timing(tienDoDong, {
      toValue: progress,
      duration: 900,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  // Tạo hiệu ứng khi người chơi lên cấp
  useEffect(() => {
    Animated.sequence([
      Animated.spring(kichThuocHuyHieu, {
        toValue: 1.15,
        friction: 4,
        useNativeDriver: true,
      }),

      Animated.spring(kichThuocHuyHieu, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  }, [level]);

  // Chuyển đổi phần trăm thành chiều rộng thanh tiến độ
  const chieuRong = tienDoDong.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>

      {/* Phần tiêu đề hồ sơ */}

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          HỒ SƠ NGƯỜI CHƠI
        </Text>

        <View style={styles.online}>
          <View style={styles.onlineDot} />

          <Text style={styles.onlineText}>
            ĐANG HOẠT ĐỘNG
          </Text>
        </View>
      </View>

      {/* Thông tin nhân vật */}

      <View style={styles.profile}>

        <View style={styles.avatar}>
          <Text style={styles.avatarIcon}>
            ⚔️
          </Text>

          <View style={styles.avatarDot} />
        </View>

        <View style={styles.playerInfo}>
          <Text style={styles.playerName}>
            TIẾN ĐẠT
          </Text>

          <Text style={styles.playerRole}>
            NHÀ PHÁT TRIỂN TẬP SỰ
          </Text>

          <Text style={styles.playerLocation}>
            NHA TRANG, VIỆT NAM
          </Text>
        </View>

        <Animated.View
          style={[
            styles.levelBadge,
            {
              transform: [
                { scale: kichThuocHuyHieu },
              ],
            },
          ]}
        >
          <Text style={styles.levelLabel}>
            CẤP ĐỘ
          </Text>

          <Text style={styles.levelNumber}>
            {String(level).padStart(2, '0')}
          </Text>
        </Animated.View>

      </View>

      {/* Thanh điểm kinh nghiệm */}

      <View style={styles.xpSection}>

        <View style={styles.xpHeader}>
          <Text style={styles.xpTitle}>
            ĐIỂM KINH NGHIỆM
          </Text>

          <Text style={styles.xpNumber}>
            {xp} / {maxXp} XP
          </Text>
        </View>

        <View style={styles.progressBackground}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: chieuRong,
              },
            ]}
          />
        </View>

        <View style={styles.xpFooter}>
          <Text style={styles.xpFooterText}>
            {level >= 2
              ? 'ĐÃ ĐẠT CẤP MỚI'
              : 'MỤC TIÊU TIẾP THEO'}
          </Text>

          <Text style={styles.xpFooterText}>
            CÒN {Math.max(0, maxXp - xp)} XP
          </Text>
        </View>

      </View>

      {/* Trạng thái người chơi */}

      <View style={styles.statusContainer}>
        <View style={styles.statusDot} />

        <Text style={styles.statusText}>
          {status}
        </Text>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({

  container: {
    backgroundColor: mauSac.nenThe,
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: mauSac.vien,
    marginBottom: 22,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  headerTitle: {
    color: mauSac.chuPhu,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },

  online: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: mauSac.thanhCong,
    marginRight: 6,
  },

  onlineText: {
    color: mauSac.thanhCong,
    fontSize: 8,
    fontWeight: 'bold',
  },

  profile: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 66,
    height: 66,
    borderRadius: 20,
    backgroundColor: mauSac.nenPhu,
    borderWidth: 1,
    borderColor: mauSac.vang,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  avatarIcon: {
    fontSize: 30,
  },

  avatarDot: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: mauSac.thanhCong,
    bottom: 3,
    right: 3,
    borderWidth: 2,
    borderColor: mauSac.nenThe,
  },

  playerInfo: {
    flex: 1,
  },

  playerName: {
    color: mauSac.trang,
    fontSize: 16,
    fontWeight: '900',
  },

  playerRole: {
    color: mauSac.vang,
    fontSize: 9,
    fontWeight: 'bold',
    marginTop: 5,
  },

  playerLocation: {
    color: mauSac.chuPhu,
    fontSize: 8,
    marginTop: 5,
  },

  levelBadge: {
    width: 72,
    height: 82,
    backgroundColor: '#292438',
    borderWidth: 1.5,
    borderColor: mauSac.vang,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  levelLabel: {
    color: mauSac.vang,
    fontSize: 9,
    fontWeight: 'bold',
  },

  levelNumber: {
    color: mauSac.vangSang,
    fontSize: 35,
    fontWeight: '900',
  },

  xpSection: {
    marginTop: 27,
  },

  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  xpTitle: {
    color: mauSac.chuPhu,
    fontSize: 9,
    fontWeight: 'bold',
  },

  xpNumber: {
    color: mauSac.vangSang,
    fontSize: 10,
    fontWeight: 'bold',
  },

  progressBackground: {
    height: 9,
    backgroundColor: mauSac.nenPhu,
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: mauSac.vang,
    borderRadius: 10,
  },

  xpFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 9,
  },

  xpFooterText: {
    color: mauSac.chuPhu,
    fontSize: 8,
  },

  statusContainer: {
    marginTop: 22,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: mauSac.vien,
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: mauSac.vang,
    marginRight: 8,
  },

  statusText: {
    color: mauSac.chuPhu,
    fontSize: 9,
    fontWeight: 'bold',
  },

});

export default ProgressCard;