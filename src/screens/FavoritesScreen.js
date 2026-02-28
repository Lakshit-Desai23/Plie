import React from 'react';
import { View, FlatList, Text } from 'react-native';
import { useSelector } from 'react-redux';
import EventCard from '../components/EventCard';

export default function FavoritesScreen() {
  const favorites = useSelector(state => state.favorites);

  if (!favorites.length) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>No Favorites Yet</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favorites}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <EventCard item={item} />}
    />
  );
}