import { useCallback, useEffect, useState } from 'react'
import { View, StyleSheet, Text, Pressable } from 'react-native'
import LocationTracker from './LocationTracker'
import MapView, { Polyline } from 'react-native-maps'
import ActionButton from './ActionButton.js'
import haversineDistance from './distanceCalculator.js'
import { Trip } from './trip.js'
import { addTrip } from './cloudModule.js'
import { useRef } from 'react'

const MODES = ['Walk', 'Run', 'Bike']

export default function GoScreen() {
  const [tripState, setTripState] = useState('notStarted')
  const [mode, setMode] = useState('Walk')
  const [elapsedMs, setElapsedMs] = useState(0)
  const [startedAt, setStartedAt] = useState(null)
  const [distanceMeters, setDistanceMeters] = useState(0)
  const [samples, setSamples] = useState([])
  const previousLocation = useRef(null)

  const pathCoordinates = samples.map((sample) => ({
    latitude: sample.location.coords.latitude,
    longitude: sample.location.coords.longitude,
  }))

  const handleSample = useCallback((sample) => {
    setSamples((current) => [...current, sample])

    const previous = previousLocation.current

    if (previous) {
      setDistanceMeters((total) => total + haversineDistance(previous, sample.location) * 1000)
    }

    previousLocation.current = sample.location
  }, [])

  useEffect(() => {
    if (tripState !== 'started') return

    const timer = setInterval(() => {
      setElapsedMs((current) => current + Date.now() - startedAt)
      setStartedAt(Date.now())
    }, 1000)

    return () => clearInterval(timer)
  }, [tripState, startedAt])

  function startTrip() {
    setElapsedMs(0);
    setStartedAt(Date.now())
    setTripState('started');
  }

  function stopTrip() {
    if (startedAt) {
      setElapsedMs((current) => current + Date.now() - startedAt)
    }

    setStartedAt(null)
    previousLocation.current = null
    setTripState('stopped')
  }

  function resumeTrip() {
    setStartedAt(Date.now())
    setTripState('started')
  }

  function endTrip() {
    setStartedAt(null)
    setTripState('notStarted')
    setElapsedMs(0)
    const trip = new Trip(`${mode} on ${Date.now()}`, '', samples, mode);
    addTrip(trip);
  }

  const totalSeconds = Math.floor(elapsedMs / 1000)
  const timeText = [
    Math.floor(totalSeconds / 3600),
    Math.floor((totalSeconds % 3600) / 60),
    totalSeconds % 60,
  ]
    .map((time) => String(time).padStart(2, '0'))
    .join(':')

  // For now, the LocationTracker only works in the foreground.
  return (
    <View style={styles.screen}>
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 55.67611,
            longitude: 12.56833,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          showsUserLocation
        >
          {pathCoordinates.length >= 2 ? (
            <Polyline
              coordinates={pathCoordinates}
              strokeColor="#1677fff"
              strokWidth={5}
            />
          ) : null}
        </MapView>
      </View>

      <View style={styles.panel}>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Distance</Text>
            <Text style={styles.statValue}>{distanceMeters}m</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Time</Text>
            <Text style={styles.statValue}>{timeText}</Text>
          </View>
        </View>

        {tripState === 'notStarted' && (
          <>
            <View style={styles.modeRow}>
              {MODES.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setMode(item)}
                  style={[
                    styles.modeButton,
                    mode === item && styles.modeButtonSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.modeText,
                      mode === item && styles.modeTextSelected,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <ActionButton label="Start trip" color="#238636" onPress={startTrip} />
          </>
        )}

        {tripState === 'started' && (
          <>
            <LocationTracker onLocationUpdate={handleSample} />
            <ActionButton label="Stop" color="#d1242f" onPress={stopTrip} />
          </>
        )}

        {tripState === 'stopped' && (
          <View style={styles.stoppedButtons}>
            <ActionButton label="Resume" color="#238636" onPress={resumeTrip} />
            <ActionButton label="End trip" color="#d1242f" onPress={endTrip} />
          </View>
        )}
      </View>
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
  modeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  modeButton: {
    borderColor: '#aaa',
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 22,
    paddingVertical: 10,
  },
  modeButtonSelected: {
    backgroundColor: '#e8f2ff',
    borderColor: '#1677ff',
  },
  modeText: {
    color: '#333',
    fontSize: 16,
  },
  modeTextSelected: {
    color: '#075bcc',
    fontWeight: '600',
  },
  stoppedButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    alignItems: 'center',
    borderRadius: 10,
    flex: 1,
    justifyContent: 'center',
    minHeight: 50,
    paddingHorizontal: 16,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
});
