
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import DIA_DIEM from '../data/diaDiem';
import DiaDiem from './DiaDiem';
import { MAU } from '../styles/mauSac';

export default function NoiBat() {
  return (
    <View style={styles.container}>
      <View style={styles.dauMuc}>
        <View>
          <Text style={styles.tieuDe}>Điểm đến nổi bật</Text>
          <Text style={styles.moTa}>Những nơi không nên bỏ lỡ</Text>
        </View>
        <Text style={styles.xemThem}>Khám phá →</Text>
      </View>

      <FlatList
        data={DIA_DIEM}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <DiaDiem item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 28,
    marginBottom: 20,
  },
  dauMuc: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  tieuDe: {
    color: MAU.chu,
    fontSize: 19,
    fontWeight: '900',
  },
  moTa: {
    color: MAU.chuPhu,
    fontSize: 12,
    marginTop: 4,
  },
  xemThem: {
    color: MAU.do,
    fontSize: 12,
    fontWeight: '800',
  },
});
