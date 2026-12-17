import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { MAU } from '../styles/mauSac';
import { ANH_CAU_CHUYEN } from '../data/cauChuyen';

import NutQuayLai from '../components/NutQuayLai';

export default function DetailScreen({ navigation, route }) {
  const story = route.params?.story;

  if (!story) {
    return (
      <View style={styles.loi}>
        <Text style={styles.chuLoi}>
          Không tìm thấy câu chuyện.
        </Text>

        <NutQuayLai
          onPress={() => navigation.goBack()}
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.manHinh}
      contentContainerStyle={styles.noiDung}
      showsVerticalScrollIndicator={false}
    >
      <NutQuayLai
        onPress={() => navigation.goBack()}
      />

      <Text style={styles.nhan}>
        STORY DETAIL / {story.id}
      </Text>

      <Image
        source={ANH_CAU_CHUYEN[story.tenAnh]}
        style={styles.anh}
        resizeMode="cover"
      />

      <Text style={styles.danhMuc}>
        {story.danhMuc}
      </Text>

      <Text style={styles.tieuDe}>
        {story.tieuDe}
      </Text>

      <Text style={styles.phuDe}>
        {story.phuDe}
      </Text>

      <View style={styles.duongKe} />

      <Text style={styles.tieuDeMoTa}>
        THE STORY
      </Text>

      <Text style={styles.moTa}>
        {story.moTa}
      </Text>

      <View style={styles.thongTin}>
        <Text style={styles.maSo}>
          FRAME NO. {story.id}
        </Text>

        <Text style={styles.maSo}>
          FRAMELOG ARCHIVE
        </Text>
      </View>

      <View style={styles.chanTrang}>
        <Text style={styles.chanLogo}>
          FRAMELOG STORIES
        </Text>

        <Text style={styles.chanMoTa}>
          STREETS HAVE STORIES.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  manHinh: {
    flex: 1,
    backgroundColor: MAU.nen,
  },

  noiDung: {
    padding: 22,
    paddingTop: 55,
  },

  nhan: {
    color: MAU.vang,
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 20,
  },

  anh: {
    width: '100%',
    height: 350,
    borderRadius: 12,
    backgroundColor: MAU.the,
  },

  danhMuc: {
    color: MAU.cam,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 25,
  },

  tieuDe: {
    color: MAU.trang,
    fontSize: 34,
    fontWeight: '900',
    marginTop: 10,
  },

  phuDe: {
    color: MAU.vang,
    fontSize: 16,
    marginTop: 8,
  },

  duongKe: {
    height: 1,
    backgroundColor: MAU.vien,
    marginVertical: 28,
  },

  tieuDeMoTa: {
    color: MAU.trang,
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 15,
  },

  moTa: {
    color: MAU.chuPhu,
    fontSize: 14,
    lineHeight: 25,
  },

  thongTin: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: MAU.vien,
    marginTop: 30,
    paddingTop: 18,
  },

  maSo: {
    color: MAU.vang,
    fontSize: 9,
    letterSpacing: 1,
  },

  chanTrang: {
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: MAU.vien,
    paddingTop: 25,
    marginTop: 40,
    marginBottom: 20,
  },

  chanLogo: {
    color: MAU.trang,
    fontWeight: 'bold',
    letterSpacing: 2,
    fontSize: 12,
  },

  chanMoTa: {
    color: MAU.chuPhu,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 7,
  },

  loi: {
    flex: 1,
    backgroundColor: MAU.nen,
    padding: 25,
    justifyContent: 'center',
  },

  chuLoi: {
    color: MAU.trang,
    marginBottom: 20,
  },
});