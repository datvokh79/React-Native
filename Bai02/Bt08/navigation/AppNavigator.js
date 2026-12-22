
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';

import DrawerNavigator from './DrawerNavigator';

export default function AppNavigator() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (item) => {
    setFavorites((current) => {
      const exists = current.some(
        (favorite) => favorite.id === item.id
      );

      if (exists) {
        return current.filter(
          (favorite) => favorite.id !== item.id
        );
      }

      return [...current, item];
    });
  };

  return (
    <NavigationContainer>
      <DrawerNavigator
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />
    </NavigationContainer>
  );
}
