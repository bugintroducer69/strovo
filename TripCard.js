import { View, Text, StyleSheet, Pressable } from "react-native"
import { useNavigation } from "@react-navigation/native"

export default function TripCard({ trip }) {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Pressable onPress={(trip) => navigation.navigate("Trip", { trip: trip })}>
        <View style={styles.row}>
          <Text style={styles.title}>{trip.title}</Text>
          <Text style={styles.faint_text}> #{trip.id}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.faint_text}>{trip.distance}km - {trip.modality}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: 700,
  },
  faint_text: {
    fontSize: 14,
    fontWeight: 200,
    color: 'gray',
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    flexDirection: 'column',
    padding: 8,
    backgroundColor: 'white',
    borderRadius: 4,
  },
});
