import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native'
import { useNavigation } from "@react-navigation/native"
import TripCard from './TripCard';
import AuthGate from './AuthGate';
import { useTrips } from './cloudModule';
import { useEffect } from 'react';

export default function HomeScreen() {
  const navigation = useNavigation();

  const { trips, loading, fetchTrips } = useTrips()

  useEffect(() => {
    fetchTrips()
  }, [])

  if (loading) return <Text>Loading…</Text>

  return (
    <AuthGate>
      <View style={styles.container}>
        <FlatList
          data={trips}
          renderItem={({ item }) => <TripCard trip={item} />}
          keyExtractor={(item => item.id)}
          ListEmptyComponent={<Text style={styles.no_items_text}>No trips yet.</Text>}
        />

        <Pressable
          onPress={() => navigation.navigate("Move")}
          style={styles.go_button}
        >
          <Text style={{ color: 'white' }}>GO!</Text>
        </Pressable>
      </View>
    </AuthGate>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  no_items_text: {
    fontSize: 24,
    fontWeight: 100,
    color: 'gray',
    opacity: 80,
  },
  go_button: {
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
    zIndex: 1,
    backgroundColor: '#6200ee',
    borderRadius: 8,
    width: '90%',
    height: '8%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
