import { useState, useRef, useEffect } from 'react';
import { Alert, AppState } from 'react-native';

import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { khoangCach } from '../utils/dinhDang';

const KEY = '@coasttrack/trips';

export function useHanhTrinh() {
  // Trạng thái vị trí và quyền truy cập
  const [viTri, setViTri] = useState(null);
  const [quyen, setQuyen] = useState('undetermined');

  // Trạng thái hành trình
  const [dangGhi, setDangGhi] = useState(false);
  const [diem, setDiem] = useState([]);
  const [tong, setTong] = useState(0);

  // Thời gian hành trình
  const [batDau, setBatDau] = useState(0);
  const [bayGio, setBayGio] = useState(Date.now());

  // Lịch sử và trạng thái tải dữ liệu
  const [lichSu, setLichSu] = useState([]);
  const [sanSang, setSanSang] = useState(false);

  // Các tham chiếu dùng trong quá trình theo dõi GPS
  const watch = useRef(null);
  const active = useRef(false);
  const points = useRef([]);
  const distance = useRef(0);
  const start = useRef(0);
  const busy = useRef(false);
  const mounted = useRef(true);

  // Tải lịch sử khi ứng dụng khởi động
  useEffect(() => {
    mounted.current = true;

    AsyncStorage.getItem(KEY)
      .then((v) => {
        if (v && mounted.current) {
          setLichSu(JSON.parse(v));
        }
      })
      .catch(() => {
        Alert.alert('Không đọc được lịch sử');
      })
      .finally(() => {
        if (mounted.current) {
          setSanSang(true);
        }
      });

    return () => {
      mounted.current = false;
      watch.current?.remove();
      active.current = false;
    };
  }, []);

  // Xin quyền và lấy vị trí hiện tại
  async function xinQuyen() {
    try {
      const p = await Location.requestForegroundPermissionsAsync();

      setQuyen(p.status);

      if (p.status !== 'granted') {
        Alert.alert(
          'Chưa có quyền vị trí',
          'Hãy cấp quyền vị trí trong cài đặt thiết bị.'
        );

        return false;
      }

      const v = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setViTri(v);
      return true;
    } catch (e) {
      Alert.alert(
        'GPS chưa sẵn sàng',
        'Hãy bật dịch vụ vị trí và thử lại.'
      );

      return false;
    }
  }

  // Cập nhật thời gian mỗi giây khi đang ghi
  useEffect(() => {
    if (!dangGhi) return;

    const timer = setInterval(() => {
      setBayGio(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, [dangGhi]);

  // Theo dõi trạng thái hoạt động của ứng dụng
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active' && active.current) {
        Alert.alert(
          'Theo dõi GPS',
          'Ứng dụng chỉ ghi vị trí khi hoạt động ở tiền cảnh.'
        );
      }
    });

    return () => sub.remove();
  }, []);

  // Bắt đầu ghi hành trình
  async function batDauGhi() {
    if (busy.current || active.current) return;

    busy.current = true;

    try {
      if (!(await xinQuyen())) return;

      // Đặt lại dữ liệu cho hành trình mới
      points.current = [];
      distance.current = 0;
      start.current = Date.now();

      setBatDau(start.current);
      setBayGio(start.current);
      setDiem([]);
      setTong(0);

      active.current = true;
      setDangGhi(true);

      // Theo dõi vị trí GPS
      const w = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 2000,
          distanceInterval: 5,
        },
        (v) => {
          if (!active.current) return;

          setViTri(v);

          const p = {
            latitude: v.coords.latitude,
            longitude: v.coords.longitude,
            timestamp: v.timestamp,
          };

          // Bỏ qua vị trí có độ chính xác thấp
          if (v.coords.accuracy != null && v.coords.accuracy > 50) {
            return;
          }

          const old = points.current.at(-1);

          if (old) {
            const d = khoangCach(old, p);

            // Lọc các điểm quá gần hoặc nhảy vị trí bất thường
            if (d < 0.003 || d > 0.5) return;

            distance.current += d;
          }

          points.current = [...points.current, p];

          setDiem(points.current);
          setTong(distance.current);
        }
      );

      watch.current = w;
    } catch (e) {
      active.current = false;
      setDangGhi(false);

      Alert.alert('Không thể theo dõi GPS');
    } finally {
      busy.current = false;
    }
  }

  // Kết thúc và lưu hành trình
  async function ketThuc() {
    if (!active.current || busy.current) return;

    busy.current = true;

    try {
      const end = Date.now();

      const trip = {
        id: String(start.current),
        start: start.current,
        end,
        distance: distance.current,
        points: points.current,
        accuracy: viTri?.coords.accuracy ?? null,
      };

      const next = [trip, ...lichSu];

      await AsyncStorage.setItem(KEY, JSON.stringify(next));

      setLichSu(next);

      // Dừng theo dõi GPS
      active.current = false;
      watch.current?.remove();
      watch.current = null;

      setDangGhi(false);
      setDiem([]);
      setTong(0);

      Alert.alert('Đã lưu hành trình');
    } catch (e) {
      Alert.alert(
        'Lưu thất bại',
        'Hành trình vẫn đang ghi. Hãy thử lại.'
      );
    } finally {
      busy.current = false;
    }
  }

  // Xóa hành trình khỏi lịch sử
  async function xoa(id) {
    const next = lichSu.filter((t) => t.id !== id);

    try {
      await AsyncStorage.setItem(KEY, JSON.stringify(next));
      setLichSu(next);
    } catch (e) {
      Alert.alert('Không thể xóa hành trình');
    }
  }

  return {
    viTri,
    quyen,
    dangGhi,
    diem,
    tong,
    batDau,
    bayGio,
    lichSu,
    sanSang,
    xinQuyen,
    batDauGhi,
    ketThuc,
    xoa,
  };
}