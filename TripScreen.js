import { StyleSheet, Text, View } from 'react-native'
import MapView, { Polyline } from 'react-native-maps'

export default function TripScreen({ route }) {
  const trip = route.params.trip;

  const coordinates = (trip.samples ?? []).map((sample) => ({
    latitude: Number(sample.latitude),
    longitude: Number(sample.longitude),
  }))

  console.log(trip)
  const timestamps = trip.samples.map((s) => Date.parse(s.timestamp))
  const validTimestamps = timestamps.filter(Number.isFinite)

  const elapsedMs =
    validTimestamps.length >= 2
      ? Math.max(...validTimestamps) - Math.min(...validTimestamps)
      : 0

  const totalSeconds = Math.floor(elapsedMs / 1000)

  const timeText = [
    Math.floor(totalSeconds / 3600),
    Math.floor((totalSeconds % 3600) / 60),
    totalSeconds % 60,
  ]
    .map((time) => String(time).padStart(2, "0"))
    .join(":")

  const distanceText =
    Number(trip.distance).toFixed(2) + 'km'

  return (
    <View style={styles.screen}>
      <Text style={styles.headerText}>{trip.title}</Text>
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 55.67611,
            longitude: 12.56833,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          {coordinates.length >= 2 ? (
            <Polyline
              coordinates={coordinates}
              strokeColor="#1677ff"
              strokeWidth={5}
            />
          ) : null}
        </MapView>
      </View>

      <View style={styles.panel}>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Distance</Text>
            <Text style={styles.statValue}>{distanceText}</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statLabel}>Time</Text>
            <Text style={styles.statValue}>{timeText}</Text>
          </View>
        </View>

        <View style={styles.summaryRow}>
          <SummaryPanel
            label="Mode"
            value={`${trip.modality}`}
          />
          <SummaryPanel
            label="Avg. speed"
            value={`${Number(trip.average_speed_kmh).toFixed(3)} km/h`}
          />
          <SummaryPanel
            label="Max speed"
            value={`${Number(trip.max_speed_kmh).toFixed(3)}`}
          />
        </View>


      </View>
    </View>
  )
}

function SummaryPanel({ label, value }) {
  return (
    <View style={styles.summaryPanel}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.summaryValue} numberOfLines={1}>
        {value}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mapContainer: {
    flex: 7,
    marginHorizontal: 8,
    marginTop: 8,
    overflow: 'hidden',
    borderRadius: 12,
  },
  map: {
    flex: 1,
  },
  panel: {
    flex: 3,
    justifyContent: 'space-evenly',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
    minWidth: 120,
  },
  statLabel: {
    color: '#666',
    fontSize: 14,
  },
  statValue: {
    color: '#111',
    fontSize: 22,
    fontWeight: '600',
    marginTop: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  summaryPanel: {
    alignItems: 'center',
    backgroundColor: '#f6f8fa',
    borderColor: '#ddd',
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    justifyContent: 'center',
    minHeight: 72,
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  summaryValue: {
    color: '#111',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  headerText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#000000',
  }
})
