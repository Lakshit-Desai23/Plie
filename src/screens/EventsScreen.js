import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import api from '../api/axiosInstance';
import EventCard from '../components/EventCard';

export default function EventsScreen({ route }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = route?.params?.token;

  const fetchEvents = async () => {
    try {
      const res = await api.post(
        '/events-listing',
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log('Events Response:', res.data);

      if (res.data.success) {
        setEvents(res.data.data.events);
      }

    } catch (error) {
      console.log('Events Error:', error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Hello Renzo!</Text>
      <Text style={styles.sub}>Are you ready to dance?</Text>

      <FlatList
        data={events}
        keyExtractor={(item, index) =>
          `${item.event_id}_${item.event_date_id}_${index}`
        }
        renderItem={({ item }) => <EventCard item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  header: { fontSize: 20, fontWeight: 'bold' },
  sub: { marginBottom: 15, color: '#666' },
});