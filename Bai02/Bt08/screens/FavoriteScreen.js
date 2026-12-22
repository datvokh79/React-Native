
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';
import TravelHeader from '../components/TravelHeader';
import FavoriteCard from '../components/FavoriteCard';

export default function FavoriteScreen({
  navigation,
  favorites = [],
  toggleFavorite,
}) {
  return (
    <View style={styles.container}>
      <TravelHeader
        subtitle="YOUR SAVED PLACES"
        onMenuPress={() => navigation.getParent()?.getParent()?.openDrawer()}
      />

      <View style={styles.heading}>
        <Text style={styles.smallTitle}>
          MY COLLECTION
        </Text>

        <Text style={styles.title}>
          Điểm đến yêu thích
        </Text>

        <Text style={styles.description}>
          Những địa điểm bạn muốn khám phá và lưu giữ
          trong hành trình tại đảo Hòn Tre.
        </Text>

        {favorites.length > 0 && (
          <View style={styles.countContainer}>
            <Text style={styles.countText}>
              {favorites.length} địa điểm đã lưu
            </Text>
          </View>
        )}
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={[
          styles.list,
          favorites.length === 0 && styles.emptyList,
        ]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <FavoriteCard
            item={item}
            onPress={() =>
              navigation.navigate('Detail', { item })
            }
            onRemove={() => toggleFavorite(item)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIconContainer}>
              <Text style={styles.emptyIcon}>♡</Text>
            </View>

            <Text style={styles.emptyTitle}>
              Chưa có địa điểm yêu thích
            </Text>

            <Text style={styles.emptyDescription}>
              Hành trình của bạn vẫn đang chờ bắt đầu.
              Hãy khám phá các khu vực tại VinWonders
              và lưu lại những nơi bạn muốn trải nghiệm nhé!
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  heading: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 18,
  },

  smallTitle: {
    color: colors.ocean,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  title: {
    color: colors.navy,
    fontSize: 23,
    fontWeight: '900',
    marginTop: 7,
  },

  description: {
    color: colors.subText,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },

  countContainer: {
    alignSelf: 'flex-start',
    backgroundColor: colors.sand,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 13,
  },

  countText: {
    color: colors.ocean,
    fontSize: 11,
    fontWeight: '800',
  },

  list: {
    paddingHorizontal: 20,
    paddingBottom: 25,
  },

  emptyList: {
    flexGrow: 1,
  },

  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 35,
    paddingBottom: 70,
  },

  emptyIconContainer: {
    width: 105,
    height: 105,
    borderRadius: 55,
    backgroundColor: colors.sand,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyIcon: {
    fontSize: 65,
    color: colors.coral,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.navy,
    marginTop: 20,
    textAlign: 'center',
  },

  emptyDescription: {
    fontSize: 12,
    color: colors.subText,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 9,
  },
});
