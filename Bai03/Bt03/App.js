import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Platform
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

// Danh mục và hình ảnh trang phục
const tuDo = [
  {
    id: 'khoac',
    ten: 'Áo khoác',
    monDo: [
      {
        ten: 'Áo khoác xám',
        anh: require('./assets/ao-khoac-01.jpg')
      },
      {
        ten: 'Bomber đen',
        anh: require('./assets/ao-khoac-02.jpg')
      }
    ]
  },
  {
    id: 'thun',
    ten: 'Áo thun',
    monDo: [
      {
        ten: 'Áo thun trắng',
        anh: require('./assets/ao-thun-01.jpg')
      },
      {
        ten: 'Áo thun đen',
        anh: require('./assets/ao-thun-02.jpg')
      }
    ]
  },
  {
    id: 'quan',
    ten: 'Quần',
    monDo: [
      {
        ten: 'Quần baggy đen',
        anh: require('./assets/quan-01.jpg')
      },
      {
        ten: 'Quần jean xanh',
        anh: require('./assets/quan-02.jpg')
      }
    ]
  },
  {
    id: 'giay',
    ten: 'Giày',
    monDo: [
      {
        ten: 'Sneaker xám',
        anh: require('./assets/giay-01.jpg')
      },
      {
        ten: 'Sneaker trắng',
        anh: require('./assets/giay-02.jpg')
      }
    ]
  }
];

// Bảng màu giao diện
const mau = {
  nen: '#F6F3ED',
  den: '#20211F',
  xam: '#777972',
  vien: '#D9D7D0',
  trang: '#FFFFFF',
  nhan: '#D6E4B8',
  nenAnh: '#E8E5DE'
};

// Khởi tạo bộ trang phục mặc định
const taoBoDo = () => ({
  khoac: 0,
  thun: 0,
  quan: 0,
  giay: 0
});

export default function App() {
  const [tenBoDo, setTenBoDo] = useState('Phố bụi');
  const [luaChon, setLuaChon] = useState(taoBoDo);
  const [danhMuc, setDanhMuc] = useState('khoac');
  const [banDaLuu, setBanDaLuu] = useState(null);
  const [daThoat, setDaThoat] = useState(false);

  const [thongBao, setThongBao] = useState(
    'Sẵn sàng phối trang phục'
  );

  const mucHienTai = tuDo.find(
    (muc) => muc.id === danhMuc
  );

  // So sánh bộ đồ hiện tại với bản đã lưu
  const coThayDoi =
    banDaLuu === null ||
    banDaLuu.ten !== tenBoDo.trim() ||
    tuDo.some(
      (muc) =>
        banDaLuu.luaChon[muc.id] !== luaChon[muc.id]
    );

  const trangThai = banDaLuu
    ? coThayDoi
      ? 'Có thay đổi chưa lưu'
      : 'Đã lưu bộ trang phục'
    : 'Chưa lưu bộ trang phục';

  // Thay đổi món đồ trong danh mục
  const chonMonDo = (chiSo) => {
    setLuaChon((cu) => ({
      ...cu,
      [danhMuc]: chiSo
    }));

    setThongBao('Đã cập nhật trang phục');
  };

  // Lưu thông tin bộ đồ
  const xuLyLuu = () => {
    const ten = tenBoDo.trim();

    if (!ten) {
      Alert.alert(
        'Thiếu thông tin',
        'Vui lòng nhập tên bộ trang phục.',
        [{ text: 'Đã hiểu' }]
      );
      return;
    }

    setTenBoDo(ten);

    setBanDaLuu({
      ten,
      luaChon: { ...luaChon }
    });

    setThongBao('Lưu bộ trang phục thành công');

    Alert.alert(
      'Lưu thành công',
      `Bộ trang phục "${ten}" đã được lưu.`,
      [{ text: 'Đồng ý' }]
    );
  };

  // Xác nhận trước khi xóa dữ liệu
  const xuLyXoa = () => {
    Alert.alert(
      'Xác nhận xóa dữ liệu',
      'Tên và các lựa chọn trang phục hiện tại sẽ được đặt lại. Bạn có muốn tiếp tục?',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
          onPress: () =>
            setThongBao('Đã hủy thao tác xóa')
        },
        {
          text: 'Đồng ý',
          style: 'destructive',
          onPress: () => {
            setTenBoDo('');
            setLuaChon(taoBoDo());
            setBanDaLuu(null);
            setDanhMuc('khoac');
            setThongBao('Đã xóa dữ liệu bộ trang phục');
          }
        }
      ],
      { cancelable: false }
    );
  };

  // Xác nhận trước khi kết thúc phiên
  const xuLyThoat = () => {
    const noiDung = coThayDoi
      ? 'Bạn còn thông tin chưa lưu. Bạn có chắc muốn kết thúc phiên sử dụng?'
      : 'Bạn có muốn kết thúc phiên sử dụng không?';

    Alert.alert(
      'Xác nhận thoát',
      noiDung,
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
          onPress: () =>
            setThongBao('Đã hủy thao tác thoát')
        },
        {
          text: 'Đồng ý',
          onPress: () => {
            setDaThoat(true);
            setThongBao('Đã kết thúc phiên sử dụng');
          }
        }
      ],
      { cancelable: false }
    );
  };

  // Bắt đầu phiên sử dụng mới
  const moLai = () => {
    setTenBoDo('Phố bụi');
    setLuaChon(taoBoDo());
    setBanDaLuu(null);
    setDanhMuc('khoac');
    setDaThoat(false);
    setThongBao('Đã bắt đầu phiên sử dụng mới');
  };

  // Màn hình sau khi xác nhận thoát
  if (daThoat) {
    return (
      <SafeAreaView style={s.khungThoat}>
        <StatusBar barStyle="light-content" />

        <View style={s.logoThoat}>
          <Text style={s.chuLogo}>FC.</Text>
        </View>

        <Text style={s.tieuDeThoat}>
          Hẹn gặp lại!
        </Text>

        <Text style={s.moTaThoat}>
          Phiên sử dụng tủ đồ đã kết thúc.
        </Text>

        <TouchableOpacity
          style={s.nutMoLai}
          onPress={moLai}
        >
          <Ionicons
            name="refresh-outline"
            size={20}
            color={mau.den}
          />

          <Text style={s.chuMoLai}>
            Mở lại ứng dụng
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.khungChinh}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={mau.nen}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={s.noiDung}
      >
        {/* Phần nhận diện ứng dụng */}
        <View style={s.dauTrang}>
          <View>
            <Text style={s.thuongHieu}>
              FIT CHECK.
            </Text>

            <Text style={s.phuDe}>
              TỦ ĐỒ CÁ NHÂN
            </Text>
          </View>

          <View style={s.logo}>
            <Text style={s.chuLogo}>FC.</Text>
          </View>
        </View>

        <View style={s.duongKe} />

        {/* Thông tin bộ trang phục */}
        <View style={s.hangNhan}>
          <Text style={s.nhanNho}>
            BỘ TRANG PHỤC / 001
          </Text>

          <View style={s.nhanTrangThai}>
            <View
              style={[
                s.cham,
                {
                  backgroundColor: coThayDoi
                    ? '#B17C38'
                    : '#537A3E'
                }
              ]}
            />

            <Text style={s.chuTrangThai}>
              {coThayDoi ? 'Chưa lưu' : 'Đã lưu'}
            </Text>
          </View>
        </View>

        <Text style={s.tenBoDo}>
          {tenBoDo.trim() || 'Bộ trang phục mới'}
        </Text>

        {/* Bảng xem trước 4 món đồ */}
        <View style={s.bangPhoi}>
          {[0, 2].map((batDau) => (
            <View key={batDau} style={s.hangAnh}>
              {tuDo.slice(batDau, batDau + 2).map((muc, i) => (
                <View
                  key={muc.id}
                  style={[
                    s.oAnh,
                    danhMuc === muc.id && s.oAnhDangChon
                  ]}
                >
                  <Image
                    source={muc.monDo[luaChon[muc.id]].anh}
                    style={s.anhTrangPhuc}
                    resizeMode="contain"
                  />

                  <View style={s.nhanSo}>
                    <Text style={s.chuSo}>
                      0{batDau + i + 1}
                    </Text>
                  </View>

                  <Text style={s.tenMonDo}>
                    {muc.ten}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        {/* Chọn danh mục trang phục */}
        <Text style={s.tieuDeMuc}>
          Phối trang phục
        </Text>

        <Text style={s.huongDan}>
          Chọn danh mục và món đồ muốn thay đổi.
        </Text>

        <View style={s.hangDanhMuc}>
          {tuDo.map((muc) => (
            <TouchableOpacity
              key={muc.id}
              style={[
                s.nutDanhMuc,
                danhMuc === muc.id && s.danhMucChon
              ]}
              onPress={() => setDanhMuc(muc.id)}
            >
              <Text
                style={[
                  s.chuDanhMuc,
                  danhMuc === muc.id && s.chuDanhMucChon
                ]}
              >
                {muc.ten}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Danh sách món đồ trong danh mục */}
        <View style={s.hangLuaChon}>
          {mucHienTai.monDo.map((mon, i) => {
            const dangChon = luaChon[danhMuc] === i;

            return (
              <TouchableOpacity
                key={`${danhMuc}-${i}`}
                style={[
                  s.theLuaChon,
                  dangChon && s.theDangChon
                ]}
                onPress={() => chonMonDo(i)}
              >
                <Image
                  source={mon.anh}
                  style={s.anhLuaChon}
                  resizeMode="contain"
                />

                <View style={s.thongTinMon}>
                  <Text style={s.chuMonLuaChon}>
                    {mon.ten}
                  </Text>

                  <Ionicons
                    name={
                      dangChon
                        ? 'checkmark-circle'
                        : 'ellipse-outline'
                    }
                    size={19}
                    color={dangChon ? mau.den : mau.xam}
                  />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Nhập tên bộ trang phục */}
        <Text style={s.tieuDeMuc}>
          Thông tin bộ đồ
        </Text>

        <Text style={s.nhanNhap}>
          Tên bộ trang phục
        </Text>

        <TextInput
          value={tenBoDo}
          onChangeText={(giaTri) => {
            setTenBoDo(giaTri);
            setThongBao('Đã chỉnh sửa tên bộ trang phục');
          }}
          style={s.oNhap}
          placeholder="Ví dụ: Phố bụi"
          placeholderTextColor="#92928C"
          maxLength={40}
        />

        {/* Nút lưu thông tin */}
        <TouchableOpacity
          style={s.nutLuu}
          onPress={xuLyLuu}
        >
          <Ionicons
            name="bookmark-outline"
            size={21}
            color={mau.trang}
          />

          <Text style={s.chuLuu}>
            Lưu thông tin
          </Text>
        </TouchableOpacity>

        {/* Nút xóa và thoát */}
        <View style={s.hangNut}>
          <TouchableOpacity
            style={s.nutPhu}
            onPress={xuLyXoa}
          >
            <Ionicons
              name="trash-outline"
              size={19}
              color={mau.den}
            />

            <Text style={s.chuNutPhu}>
              Xóa dữ liệu
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={s.nutPhu}
            onPress={xuLyThoat}
          >
            <Ionicons
              name="log-out-outline"
              size={19}
              color={mau.den}
            />

            <Text style={s.chuNutPhu}>
              Thoát
            </Text>
          </TouchableOpacity>
        </View>

        {/* Kết quả thao tác */}
        <View style={s.khungKetQua}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color={mau.den}
          />

          <View style={s.noiDungKetQua}>
            <Text style={s.nhanNho}>
              TRẠNG THÁI
            </Text>

            <Text style={s.chuKetQua}>
              {trangThai}
            </Text>

            <Text style={s.chuThongBao}>
              {thongBao}
            </Text>

            {banDaLuu && (
              <Text style={s.chuThongBao}>
                Bản đã lưu: {banDaLuu.ten}
              </Text>
            )}
          </View>
        </View>

        <Text style={s.chanTrang}>
          FIT CHECK. / TỦ ĐỒ CÁ NHÂN
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// Định dạng giao diện
const s = StyleSheet.create({
  khungChinh: {
    flex: 1,
    backgroundColor: mau.nen
  },

  noiDung: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 12,
    paddingBottom: 30
  },

  dauTrang: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  thuongHieu: {
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: -2,
    color: mau.den
  },

  phuDe: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2.5,
    color: mau.xam
  },

  logo: {
    width: 48,
    height: 48,
    backgroundColor: mau.den,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center'
  },

  chuLogo: {
    color: mau.nhan,
    fontSize: 20,
    fontWeight: '900'
  },

  duongKe: {
    height: 2,
    backgroundColor: mau.den,
    marginVertical: 18
  },

  hangNhan: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  nhanNho: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: mau.xam
  },

  nhanTrangThai: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E9E5DD',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20
  },

  cham: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6
  },

  chuTrangThai: {
    fontSize: 11,
    fontWeight: '600',
    color: mau.den
  },

  tenBoDo: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
    color: mau.den,
    marginTop: 8,
    marginBottom: 14
  },

  bangPhoi: {
    backgroundColor: mau.nenAnh,
    borderRadius: 20,
    padding: 10
  },

  hangAnh: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10
  },

  oAnh: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#F7F5EF',
    borderRadius: 12,
    marginBottom: 10,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent'
  },

  oAnhDangChon: {
    borderColor: mau.den
  },

  // Cố định chiều cao ảnh xem trước trên mobile
  anhTrangPhuc: {
    width: '100%',
    height: 150,
    backgroundColor: mau.nenAnh
  },

  nhanSo: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: mau.nen,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 5
  },

  chuSo: {
    fontSize: 10,
    fontWeight: '800',
    color: mau.den
  },

  tenMonDo: {
    fontSize: 13,
    fontWeight: '600',
    color: mau.den,
    padding: 9
  },

  tieuDeMuc: {
    fontSize: 22,
    fontWeight: '800',
    color: mau.den,
    letterSpacing: -0.5,
    marginTop: 22,
    marginBottom: 6
  },

  huongDan: {
    fontSize: 13,
    color: mau.xam,
    marginBottom: 12
  },

  hangDanhMuc: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },

  nutDanhMuc: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: mau.vien
  },

  danhMucChon: {
    backgroundColor: mau.den,
    borderColor: mau.den
  },

  chuDanhMuc: {
    fontSize: 13,
    fontWeight: '600',
    color: mau.den
  },

  chuDanhMucChon: {
    color: mau.trang
  },

  hangLuaChon: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 12,
    marginTop: 14
  },

  theLuaChon: {
    flex: 1,
    minWidth: 0,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: mau.vien,
    overflow: 'hidden',
    backgroundColor: mau.trang
  },

  theDangChon: {
    borderColor: mau.den
  },

  // Cố định chiều cao ảnh trong thẻ lựa chọn
  anhLuaChon: {
    width: '100%',
    height: 130,
    backgroundColor: mau.nenAnh
  },

  thongTinMon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 9,
    gap: 4
  },

  chuMonLuaChon: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: mau.den
  },

  nhanNhap: {
    fontSize: 14,
    color: mau.xam,
    marginBottom: 8
  },

  oNhap: {
    backgroundColor: mau.trang,
    borderWidth: 1,
    borderColor: mau.vien,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 16,
    color: mau.den
  },

  nutLuu: {
    backgroundColor: mau.den,
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 18
  },

  chuLuu: {
    fontSize: 16,
    fontWeight: '700',
    color: mau.trang
  },

  hangNut: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10
  },

  nutPhu: {
    flex: 1,
    borderWidth: 1,
    borderColor: mau.den,
    borderRadius: 12,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },

  chuNutPhu: {
    fontSize: 14,
    fontWeight: '600',
    color: mau.den
  },

  khungKetQua: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#EAE7DF',
    borderRadius: 14,
    padding: 15,
    marginTop: 18
  },

  noiDungKetQua: {
    flex: 1
  },

  chuKetQua: {
    fontSize: 15,
    fontWeight: '700',
    color: mau.den,
    marginTop: 4
  },

  chuThongBao: {
    fontSize: 13,
    color: mau.xam,
    marginTop: 4
  },

  chanTrang: {
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
    color: mau.xam,
    marginTop: 24
  },

  khungThoat: {
    flex: 1,
    backgroundColor: mau.den,
    justifyContent: 'center',
    paddingHorizontal: 28
  },

  logoThoat: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#3D4039',
    alignItems: 'center',
    justifyContent: 'center'
  },

  tieuDeThoat: {
    fontSize: 38,
    fontWeight: '800',
    color: mau.trang,
    marginTop: 18
  },

  moTaThoat: {
    fontSize: 16,
    color: '#BDBFB7',
    marginTop: 8
  },

  nutMoLai: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: mau.nhan,
    borderRadius: 14,
    padding: 15,
    marginTop: 26
  },

  chuMoLai: {
    fontSize: 16,
    fontWeight: '700',
    color: mau.den
  }
});