import { useState } from "react"
import { supabase } from "./supabaseClient.js"
import { Alert } from "react-native"
import { Trip } from './trip.js'
import { Sample } from "./sample.js"

export function useTrips() {
  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(false)

  async function fetchTrips() {
    setLoading(true)

    try {
      const { data, error } = await supabase
        .from("Trips")
        .select("*, TripSamples(latitude, longitude, timestamp)")

      if (error) throw error
      const parsedTrips = (data ?? []).map((trip) => new Trip(
        trip.title,
        trip.description,
        (trip.TripSamples ?? []).map((sample) => new Sample(
          sample.latitude,
          sample.longitude,
          sample.timestamp,
        )),
        trip.modality,
        trip.id,
        trip.avg_speed_kmh,
        trip.max_speed_kmh,
        trip.distance,
      ))

      setTrips(parsedTrips)
    } catch (error) {
      Alert.alert("Error", "Failed to fetch trips")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function addSamplesForTrip(samples, tripId) {
    samples.samples.forEach(sample => {
      sample.tripId = tripId
    })

    try {
      const { sampleError } = await supabase
        .from("TripSamples")
        .insert(samples)

      if (sampleError) throw sampleError

    } catch (sampleError) {
      Alert.alert("Error", "Failed to add samples for the trip")
      console.error(sampleError)
    }
  }

  async function addTrip(trip) {
    const { samples, ...tripWithoutSamples } = trip // Remove sample list when inserting
    try {
      const { data, error } = await supabase
        .from("Trips")
        .insert({ tripWithoutSamples })
        .select()

      if (error) throw error

      if (data) {
        trip.id = data[0].id
        setTrips((prev) => [...prev, trip])
        addSamplesForTrip(samples, trip.id)
        return trip.id
      }

    } catch (error) {
      Alert.alert("Error", "Failed to add trip")
      console.error(error)
    }
  }

  async function deleteTrip(tripId) {
    try {
      const { error } = await supabase
        .from("Trips")
        .delete()
        .eq("id", tripId)

      if (error) throw error
      setTrips((prev) => prev.filter((m) => m.id !== tripId))
    } catch (error) {
      Alert.alert("Error", "Failed to delete trip")
      console.error(error)
    }
  }

  return {
    trips,
    loading,
    fetchTrips,
    addTrip,
    deleteTrip,
  }
}
