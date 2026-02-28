import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../redux/favoritesSlice';

export default function EventCard({ item }) {
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites);

  // IMPORTANT: API me event_id duplicate hai
  // So use event_date_id as unique id
  const isFavorite = favorites.find(
    f => f.event_date_id === item.event_date_id
  );

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(item.event_date_id));
    } else {
      dispatch(addFavorite(item));
    }
  };

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.event_profile_img }}
        style={styles.image}
      />

      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.title}>{item.event_name}</Text>

        <Text style={styles.location}>
          {item.city}, {item.country}
        </Text>

        <Text style={styles.date}>
          {item.readable_from_date}
        </Text>

        {/* Dance Styles */}
        {item.danceStyles?.length > 0 && (
          <View style={styles.tagsContainer}>
            {item.danceStyles.map(style => (
              <Text key={style.ds_id} style={styles.tag}>
                {style.ds_name}
              </Text>
            ))}
          </View>
        )}
      </View>

      <TouchableOpacity onPress={toggleFavorite}>
        <Text style={{ fontSize: 22 }}>
          {isFavorite ? '💚' : '🤍'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  location: {
    color: '#777',
    marginTop: 3,
  },
  date: {
    marginTop: 3,
    fontSize: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
  },
  tag: {
    backgroundColor: '#f2f2f2',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 5,
    marginRight: 5,
    marginTop: 4,
    fontSize: 11,
  },
});