import { View, Text, StyleSheet } from "react-native"

export default function TripCard() {
  return (
    <View style={styles.container}>
      <View style={row}>
        <Text style={styles.title}>{trip.title}</Text>
        <Text style={styles.faint_text}>#{trip.id} - {trip.locationName}</Text>
      </View>
      <View style={row}>
        <Text style={styles.faint_text}>{trip.distance}km - {trip.modality}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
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
  },
  container: {
    flex: 1,
    flexDirection: 'column',
  },
});
