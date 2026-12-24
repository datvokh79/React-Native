import AsyncStorage from
  '@react-native-async-storage/async-storage';

const KHOA_HO_SO = '@CampusPassport:hoSo';

export async function docHoSo() {
  const duLieu = await AsyncStorage.getItem(
    KHOA_HO_SO
  );

  return duLieu ? JSON.parse(duLieu) : null;
}

export async function luuHoSo(hoSo) {
  await AsyncStorage.setItem(
    KHOA_HO_SO,
    JSON.stringify(hoSo)
  );
}

export async function xoaHoSo() {
  await AsyncStorage.removeItem(KHOA_HO_SO);
}