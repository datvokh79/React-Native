import React, { useRef, useEffect } from 'react';
import {
  View,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

import MapView, {
  Marker,
  Circle,
  Polyline,
} from 'react-native-maps';

import { Ionicons } from '@expo/vector-icons';
import { mau } from '../utils/mauSac';

export default function BanDo({
  viTri,
  diem = [],
  height,
  compact = false,
}) {
  const ref = useRef(null);

  // Lấy tọa độ hiện tại hoặc điểm cuối hành trình
  const c = viTri?.coords || diem[diem.length - 1];

  // Tọa độ mặc định tại Nha Trang
  const fallback = {
    latitude: 12.238,
    longitude: 109.1965,
  };

  // Di chuyển bản đồ về vị trí hiện tại
  const center = () => {
    if (c) {
      ref.current?.animateToRegion(
        {
          latitude: c.latitude,
          longitude: c.longitude,
          latitudeDelta: 0.012,
          longitudeDelta: 0.012,
        },
        500
      );
    }
  };

  // Tự động cập nhật tâm bản đồ
  useEffect(() => {
    if (c && !compact) {
      center();
    }
  }, [c?.latitude, c?.longitude]);

  return (
    <View
      style={[
        styles.container,
        {
          height: height || '100%',
          borderRadius: compact ? 20 : 0,
        },
      ]}
    >
      <MapView
        ref={ref}
        style={StyleSheet.absoluteFill}
        initialRegion={{
          latitude: c?.latitude ?? fallback.latitude,
          longitude: c?.longitude ?? fallback.longitude,
          latitudeDelta: 0.012,
          longitudeDelta: 0.012,
        }}
        scrollEnabled={!compact}
        zoomEnabled={!compact}
      >
        {/* Đường đi của hành trình */}
        {diem.length > 1 && (
          <Polyline
            coordinates={diem}
            strokeColor={mau.cyan}
            strokeWidth={6}
          />
        )}

        {/* Điểm bắt đầu hành trình */}
        {diem.length > 0 && (
          <Marker
            coordinate={diem[0]}
            pinColor={mau.xanh}
          />
        )}

        {/* Vị trí hiện tại */}
        {c && (
          <>
            <Circle
              center={c}
              radius={Math.max(
                15,
                viTri?.coords?.accuracy || 20
              )}
              fillColor="rgba(97,53,255,0.15)"
              strokeColor="rgba(97,53,255,0.35)"
            />

            <Marker
              coordinate={c}
              anchor={{ x: 0.5, y: 0.9 }}
            >
              <View style={styles.avatar}>
                <Image
                  source={require('../assets/avatar.png')}
                  style={styles.avatarImage}
                />
              </View>
            </Marker>
          </>
        )}
      </MapView>

      {/* Nút quay về vị trí hiện tại */}
      {!compact && (
        <Pressable
          onPress={center}
          style={styles.nutDinhVi}
        >
          <Ionicons
            name="locate"
            size={23}
            color={mau.tim}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },

  avatar: {
    backgroundColor: mau.tim,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: 'white',
    padding: 2,
  },

  avatarImage: {
    width: 35,
    height: 35,
    borderRadius: 20,
  },

  nutDinhVi: {
    position: 'absolute',
    right: 16,
    bottom: 18,
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 30,
    elevation: 4,
  },
});