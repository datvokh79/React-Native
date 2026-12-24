import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Keyboard,
  Alert,
  StatusBar,
  SafeAreaView,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

// Bảng màu của máy đánh chữ TypeDeck
const BangMau = {
  nen: '#241B18',
  thanMay: '#49342C',
  vienMay: '#80634D',
  dong: '#B78A51',
  giay: '#F4E8D1',
  muc: '#38271E',
  doGach: '#A83D32',
  bong: '#17110F',
  chuPhu: '#C4AB90',
};

// Các hàng phím của máy đánh chữ
const HangPhim = [
  'QWERTYUIOP',
  'ASDFGHJKL',
  'ZXCVBNM',
];

// Component phím tròn dùng chung
function PhimTron({
  kyTu,
  onPress,
  phimDacBiet = false,
  dangBat = false,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={kyTu}
      onPress={onPress}
      style={({ pressed }) => [
        styles.dePhim,
        pressed && styles.dePhimNhan,
      ]}
    >
      {({ pressed }) => (
        <View style={styles.vienPhim}>
          <View
            style={[
              styles.matPhim,
              phimDacBiet && styles.matPhimDacBiet,
              dangBat && styles.matPhimDangBat,
              pressed && styles.matPhimNhan,
            ]}
          >
            <Text
              style={[
                styles.chuPhim,
                dangBat && styles.chuPhimBat,
              ]}
            >
              {kyTu}
            </Text>
          </View>
        </View>
      )}
    </Pressable>
  );
}

// Component ba phím chức năng
function PhimChucNang({
  ten,
  bieuTuong,
  onPress,
  loai = 'thuong',
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.deChucNang,
        pressed && styles.dePhimNhan,
      ]}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.matChucNang,
            loai === 'saoChep' && styles.phimSaoChep,
            loai === 'xoa' && styles.phimXoa,
            pressed && styles.matPhimNhan,
          ]}
        >
          <Text
            style={[
              styles.bieuTuongChucNang,
              loai === 'xoa' && styles.chuTrang,
            ]}
          >
            {bieuTuong}
          </Text>

          <Text
            style={[
              styles.tenChucNang,
              loai === 'xoa' && styles.chuTrang,
            ]}
          >
            {ten}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

export default function App() {
  // Dữ liệu văn bản và trạng thái giao diện
  const [noiDung, setNoiDung] = useState('');
  const [noiDungDan, setNoiDungDan] = useState('');
  const [chuHoa, setChuHoa] = useState(false);
  const [daSaoChep, setDaSaoChep] = useState(false);

  // Đếm ký tự, hỗ trợ cả ký tự Unicode
  const soKyTu = Array.from(noiDung).length;

  // Cập nhật văn bản khi nhập bằng bàn phím điện thoại
  const capNhatNoiDung = (vanBan) => {
    setNoiDung(vanBan);
    setDaSaoChep(false);
  };

  // Nhập chữ bằng bàn phím máy đánh chữ
  const goPhim = (kyTu) => {
    const kyTuMoi = chuHoa
      ? kyTu.toUpperCase()
      : kyTu.toLowerCase();

    setNoiDung((cu) => cu + kyTuMoi);
    setDaSaoChep(false);
  };

  // Xóa một ký tự cuối cùng
  const xoaMotKyTu = () => {
    setNoiDung((cu) =>
      Array.from(cu).slice(0, -1).join('')
    );
    setDaSaoChep(false);
  };

  // Thêm dấu cách
  const themDauCach = () => {
    setNoiDung((cu) => cu + ' ');
    setDaSaoChep(false);
  };

  // Thêm dòng mới
  const xuongDong = () => {
    setNoiDung((cu) => cu + '\n');
    setDaSaoChep(false);
  };

  // Sao chép văn bản vào Clipboard
  const saoChepVanBan = async () => {
    if (noiDung.trim() === '') {
      Alert.alert(
        'Chưa có nội dung',
        'Vui lòng nhập văn bản trước khi sao chép.'
      );
      return;
    }

    try {
      await Clipboard.setStringAsync(noiDung);

      Keyboard.dismiss();
      setDaSaoChep(true);
    } catch (loi) {
      Alert.alert(
        'Lỗi sao chép',
        'Không thể sao chép văn bản. Vui lòng thử lại.'
      );
    }
  };

  // Đọc văn bản từ Clipboard
  const danVanBan = async () => {
  try {
    const vanBan = await Clipboard.getStringAsync();

    if (!vanBan || vanBan.trim() === '') {
      Alert.alert(
        'Không đọc được văn bản',
        'Hãy sao chép một đoạn chữ rồi thử dán lại.'
      );
      return;
    }

    // Hiển thị nội dung ở mục 02
    setNoiDungDan(vanBan);

    // Đưa nội dung vào ô bản thảo
    setNoiDung(vanBan);

    setDaSaoChep(false);
    Keyboard.dismiss();

    Alert.alert('Thành công', 'Đã dán văn bản!');
  } catch (loi) {
    Alert.alert('Lỗi dán', String(loi));
  }
};

  // Xác nhận trước khi xóa
  const xoaNoiDung = () => {
    if (noiDung === '' && noiDungDan === '') {
      Alert.alert(
        'Thông báo',
        'Không có nội dung để xóa.'
      );
      return;
    }

    Alert.alert(
      'Xóa văn bản',
      'Bạn có muốn xóa bản thảo và nội dung đã dán không?',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => {
            setNoiDung('');
            setNoiDungDan('');
            setDaSaoChep(false);
            setChuHoa(false);
            Keyboard.dismiss();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.ungDung}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={BangMau.nen}
      />

      <ScrollView
        contentContainerStyle={styles.noiDungTrang}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Bảng tên máy đánh chữ */}
        <View style={styles.dauTrang}>
          <View style={styles.logo}>
            <Text style={styles.chuLogo}>T</Text>
          </View>

          <View>
            <Text style={styles.tenMay}>TypeDeck</Text>
            <Text style={styles.moTa}>
              MÁY ĐÁNH CHỮ KỸ THUẬT SỐ
            </Text>
          </View>
        </View>

        {/* Thân máy đánh chữ */}
        <View style={styles.khungMay}>

          {/* Tờ giấy nhập văn bản */}
          <View style={styles.toGiay}>
            <Text style={styles.nhanBanThao}>
              01 / BẢN THẢO
            </Text>

            <View style={styles.duongKe} />

            <TextInput
              style={styles.oNhap}
              placeholder="Nhập văn bản tại đây..."
              placeholderTextColor="#927C65"
              multiline
              value={noiDung}
              onChangeText={capNhatNoiDung}
              textAlignVertical="top"
              selectionColor="#B78A5170"
            />

            <View style={styles.thongTinGiay}>
              <Text style={styles.trangThai}>
                {daSaoChep ? '✓ Đã sao chép' : ''}
              </Text>

              <Text style={styles.demKyTu}>
                {soKyTu} ký tự
              </Text>
            </View>
          </View>

          {/* Trục cuốn giấy */}
          <View style={styles.cumTruc}>
            <View style={styles.namXoay} />

            <View style={styles.trucCuon}>
              <View style={styles.anhSangTruc} />
            </View>

            <View style={styles.namXoay} />
          </View>

          {/* Bảng tên bằng đồng */}
          <View style={styles.bangTen}>
            <Text style={styles.chuBangTen}>
              T Y P E D E C K
            </Text>
          </View>

          {/* Ba phím chức năng */}
          <View style={styles.hangChucNang}>
            <PhimChucNang
              ten="Sao chép"
              bieuTuong="▣"
              loai="saoChep"
              onPress={saoChepVanBan}
            />

            <PhimChucNang
              ten="Dán"
              bieuTuong="▤"
              onPress={danVanBan}
            />

            <PhimChucNang
              ten="Xóa"
              bieuTuong="×"
              loai="xoa"
              onPress={xoaNoiDung}
            />
          </View>

          <View style={styles.nganCach} />

          {/* Bàn phím máy đánh chữ */}
          <View style={styles.banPhim}>
            {HangPhim.map((hang, viTri) => (
              <View
                key={viTri}
                style={styles.hangPhim}
              >
                {hang.split('').map((kyTu) => (
                  <PhimTron
                    key={kyTu}
                    kyTu={
                      chuHoa
                        ? kyTu
                        : kyTu.toLowerCase()
                    }
                    onPress={() => goPhim(kyTu)}
                  />
                ))}
              </View>
            ))}

            {/* Hàng phím điều khiển */}
            <View style={styles.hangDieuKhien}>
              <Pressable
                accessibilityLabel="Chuyển chữ hoa"
                onPress={() => setChuHoa(!chuHoa)}
                style={[
                  styles.phimDai,
                  chuHoa && styles.phimDangBat,
                ]}
              >
                <Text style={styles.chuPhimDai}>
                  Shift
                </Text>
              </Pressable>

              <Pressable
                accessibilityLabel="Dấu cách"
                onPress={themDauCach}
                style={({ pressed }) => [
                  styles.dauCach,
                  pressed && styles.dePhimNhan,
                ]}
              >
                <Text style={styles.chuPhimDai}>
                  Dấu cách
                </Text>
              </Pressable>

              <PhimTron
                kyTu="⌫"
                phimDacBiet
                onPress={xoaMotKyTu}
              />

              <PhimTron
                kyTu="↵"
                phimDacBiet
                onPress={xuongDong}
              />
            </View>
          </View>
        </View>

        {/* Mẩu giấy hiển thị nội dung đã dán */}
        <View style={styles.giayDaDan}>
          <Text style={styles.nhanBanThao}>
            02 / NỘI DUNG ĐÃ DÁN
          </Text>

          <View style={styles.duongKe} />

          <Text
            style={[
              styles.noiDungDaDan,
              !noiDungDan && styles.noiDungTrong,
            ]}
            selectable
          >
            {noiDungDan ||
              'Chưa có văn bản được dán.'}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Định dạng giao diện TypeDeck
const styles = StyleSheet.create({
  ungDung: {
    flex: 1,
    backgroundColor: BangMau.nen,
  },

  noiDungTrang: {
    padding: 12,
    paddingBottom: 30,
  },

  dauTrang: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    marginTop: 8,
    paddingHorizontal: 4,
  },

  logo: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: BangMau.dong,
    backgroundColor: BangMau.thanMay,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  chuLogo: {
    fontFamily: 'serif',
    fontSize: 28,
    fontWeight: 'bold',
    color: BangMau.dong,
  },

  tenMay: {
    fontFamily: 'serif',
    fontSize: 30,
    fontWeight: 'bold',
    color: BangMau.giay,
  },

  moTa: {
    fontSize: 10,
    letterSpacing: 1.3,
    color: BangMau.chuPhu,
  },

  khungMay: {
    backgroundColor: BangMau.thanMay,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: BangMau.vienMay,
    padding: 10,
    elevation: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
  },

  toGiay: {
    backgroundColor: BangMau.giay,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    padding: 14,
    marginHorizontal: 12,
  },

  nhanBanThao: {
    color: '#765B47',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },

  duongKe: {
    height: 1,
    backgroundColor: '#CDB99E',
    marginVertical: 9,
  },

  oNhap: {
    minHeight: 110,
    maxHeight: 220,
    fontSize: 16,
    lineHeight: 24,
    color: BangMau.muc,
    fontFamily: 'monospace',
    padding: 0,
  },

  thongTinGiay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },

  trangThai: {
    fontSize: 12,
    color: '#526B42',
    fontWeight: 'bold',
  },

  demKyTu: {
    fontSize: 12,
    color: '#765B47',
    fontFamily: 'monospace',
  },

  cumTruc: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: -3,
  },

  namXoay: {
    width: 17,
    height: 32,
    backgroundColor: BangMau.dong,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#795A38',
  },

  trucCuon: {
    flex: 1,
    height: 25,
    borderRadius: 12,
    backgroundColor: BangMau.bong,
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: '#68574D',
  },

  anhSangTruc: {
    height: 4,
    borderRadius: 3,
    backgroundColor: '#62544B',
  },

  bangTen: {
    alignSelf: 'center',
    backgroundColor: BangMau.dong,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 10,
    marginBottom: 12,
  },

  chuBangTen: {
    color: BangMau.muc,
    fontSize: 10,
    fontWeight: 'bold',
  },

  hangChucNang: {
    flexDirection: 'row',
    gap: 8,
  },

  deChucNang: {
    flex: 1,
    backgroundColor: BangMau.bong,
    borderRadius: 12,
    padding: 3,
    paddingBottom: 6,
  },

  matChucNang: {
    backgroundColor: BangMau.giay,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: BangMau.dong,
  },

  phimSaoChep: {
    backgroundColor: BangMau.dong,
  },

  phimXoa: {
    backgroundColor: BangMau.doGach,
  },

  bieuTuongChucNang: {
    fontSize: 20,
    color: BangMau.muc,
  },

  tenChucNang: {
    fontSize: 12,
    fontWeight: 'bold',
    color: BangMau.muc,
  },

  chuTrang: {
    color: BangMau.giay,
  },

  nganCach: {
    height: 1,
    backgroundColor: BangMau.vienMay,
    marginVertical: 14,
  },

  banPhim: {
    gap: 7,
  },

  hangPhim: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 3,
  },

  dePhim: {
    width: '9%',
    maxWidth: 38,
    backgroundColor: BangMau.bong,
    borderRadius: 30,
    padding: 2,
    paddingBottom: 4,
  },

  vienPhim: {
    aspectRatio: 1,
    borderRadius: 30,
    backgroundColor: BangMau.dong,
    padding: 2,
  },

  matPhim: {
    flex: 1,
    backgroundColor: BangMau.giay,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#C7AE88',
  },

  chuPhim: {
    color: BangMau.muc,
    fontFamily: 'serif',
    fontSize: 14,
    fontWeight: 'bold',
  },

  dePhimNhan: {
    transform: [{ translateY: 2 }],
    paddingBottom: 2,
  },

  matPhimNhan: {
    opacity: 0.78,
  },

  matPhimDacBiet: {
    backgroundColor: '#D8BE98',
  },

  matPhimDangBat: {
    backgroundColor: BangMau.dong,
  },

  chuPhimBat: {
    color: BangMau.muc,
  },

  hangDieuKhien: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  phimDai: {
    backgroundColor: BangMau.dong,
    paddingHorizontal: 8,
    paddingVertical: 9,
    borderRadius: 18,
    borderBottomWidth: 3,
    borderColor: '#795A38',
  },

  phimDangBat: {
    backgroundColor: '#E4C28E',
  },

  dauCach: {
    flex: 1,
    maxWidth: 145,
    backgroundColor: BangMau.giay,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: BangMau.dong,
    alignItems: 'center',
  },

  chuPhimDai: {
    fontSize: 12,
    fontWeight: 'bold',
    color: BangMau.muc,
  },

  giayDaDan: {
    backgroundColor: BangMau.giay,
    borderRadius: 10,
    padding: 16,
    marginTop: 18,
    borderLeftWidth: 5,
    borderLeftColor: BangMau.dong,
  },

  noiDungDaDan: {
    color: BangMau.muc,
    fontSize: 15,
    lineHeight: 23,
    fontFamily: 'monospace',
    minHeight: 36,
  },

  noiDungTrong: {
    color: '#927C65',
    fontStyle: 'italic',
  },
});