import { useEffect } from 'react'
import * as Location from 'expo-location'
import { Sample } from './sample.js'

export default function LocationTracker({ onSample }) {
  useEffect(() => {
    let subscription;

    async function startRecording() {
      const { permissionStatus } = await Location.requestForegroundPermissionsAsync();

      if (permissionStatus !== 'granted') {
        return
      }

      // Updates (hopefully) every twenty seconds or when > 30m traveled.
      // Hopefully, because the OS decides if we get the updates on time or not.
      subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 20000,
          distanceInterval: 30
        },
        (location) => {
          const sample = new Sample(
            location.coords,
            location.timestamp,
          )
          onSample(sample)
        }
      )
    }

    startRecording()

    return () => subscription.remove()
  }, [onSample])

  return null
}
