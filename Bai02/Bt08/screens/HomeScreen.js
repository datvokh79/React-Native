
import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import colors from '../styles/colors';
import destinations from '../data/destinations';
import TravelHeader from '../components/TravelHeader';
import DestinationCard from '../components/DestinationCard';
import CategoryList from '../components/CategoryList';

export default function HomeScreen({
  navigation,
  favorites = [],
  toggleFavorite,
}) {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const filteredDestinations =
    selectedCategory === 'Tất cả'
      ? destinations
      : destinations.filter(
          (item) => item.category === selectedCategory
        );

  const openDrawer = () => {
    navigation.getParent()?.openDrawer();
  };

  const renderHeader = () => (
    <View>
      <TravelHeader onMenuPress={openDrawer} />

        <ImageBackground
          source={require('../assets/banner.jpg')}
          style={styles.banner}
          imageStyle={styles.bannerImage}
        >
        <View style={styles.bannerOverlay}>
          <Text style={styles.bannerTag}>WELCOME TO WONDER ISLAND</Text>

          <Text style={styles.bannerTitle}>
            Khám phá thế giới{'\n'}kỳ diệu trên đảo Hòn Tre
          </Text>

          <Text style={styles.bannerDescription}>
            Một hành trình, muôn vàn trải nghiệm đáng nhớ.
          </Text>

          <TouchableOpacity
            style={styles.bannerButton}
            onPress={() =>
              navigation.navigate('Detail', {
                item: destinations[0],
              })
            }
          >
            <Text style={styles.bannerButtonText}>
              Bắt đầu khám phá →
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionSubtitle}>EXPLORE THE ISLAND</Text>
          <Text style={styles.sectionTitle}>Khám phá điểm đến</Text>
        </View>

        <Text style={styles.count}>06 KHU VỰC</Text>
      </View>

      <CategoryList
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      <Text style={styles.resultText}>
        {selectedCategory === 'Tất cả'
          ? 'Những trải nghiệm nổi bật'
          : `Danh mục: ${selectedCategory}`}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredDestinations}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            isFavorite={favorites.some(
              (favorite) => favorite.id === item.id
            )}
            onFavoritePress={() => toggleFavorite(item)}
            onPress={() =>
              navigation.navigate('Detail', { item })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Chưa có địa điểm trong danh mục này.
          </Text>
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
  list: {
    paddingBottom: 25,
  },
  banner: {
    height: 265,
    marginHorizontal: 20,
    borderRadius: 22,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  bannerImage: {
    borderRadius: 22,
  },
  bannerOverlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 22,
    backgroundColor: 'rgba(10, 43, 58, 0.48)',
  },
  bannerTag: {
    color: colors.aqua,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },
  bannerTitle: {
    color: colors.white,
    fontSize: 25,
    fontWeight: '900',
    lineHeight: 34,
    marginTop: 14,
  },
  bannerDescription: {
    color: colors.white,
    fontSize: 12,
    marginTop: 10,
  },
  bannerButton: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 22,
    alignSelf: 'flex-start',
    marginTop: 18,
  },
  bannerButtonText: {
    color: colors.ocean,
    fontSize: 12,
    fontWeight: '800',
  },
  sectionHeading: {
    paddingHorizontal: 22,
    marginTop: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  sectionSubtitle: {
    color: colors.ocean,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.6,
  },
  sectionTitle: {
    color: colors.navy,
    fontSize: 21,
    fontWeight: '900',
    marginTop: 5,
  },
  count: {
    color: colors.subText,
    fontSize: 10,
    fontWeight: '700',
  },
  resultText: {
    color: colors.navy,
    fontSize: 14,
    fontWeight: '800',
    marginHorizontal: 22,
    marginTop: 8,
    marginBottom: 14,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.subText,
    marginTop: 30,
  },
});
