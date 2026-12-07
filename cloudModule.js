import { useState } from "react";
import { supabase } from "./supabaseClient.js";
import { Alert } from "react-native";
import { Trip } from './trip.js'

export function useTrips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchTrips() {
    setLoading(true);

    try {
      const { data, error } = await supabase.from("trips").select("*");

      if (error) throw error;
      setTrips(data.map((trip) => new Trip(trip)) || []);
    } catch (error) {
      Alert.alert("Error", "Failed to fetch trips");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function addSamplesForTrip(trip) {
    trip.samples.forEach(sample => {
      sample.tripId = trip.id
    });

    try {
      const { sampleError } = await supabase
        .from("samples")
        .insert(trip.samples);

      if (sampleError) throw sampleError;

    } catch (sampleError) {
      Alert.alert("Error", "Failed to add samples for the trip");
      console.error(sampleError)
    }
  }

  async function addTrip(trip) {
    try {
      const { data, error } = await supabase
        .from("trips")
        .insert({ trip })
        .select();

      if (error) throw error;

      if (data) {
        setTrips((prev) => [...prev, trip]);
        return data[0].id;
      }

      trip.id = data[0].id

    } catch (error) {
      Alert.alert("Error", "Failed to add trip");
      console.error(error);
    }

    addSamplesForTrip(trip)
  }

  async function deleteTrip(tripId) {
    try {
      const { error } = await supabase
        .from("trips")
        .delete()
        .eq("id", tripId);

      if (error) throw error;
      setTrips((prev) => prev.filter((m) => m.id !== tripId));
    } catch (error) {
      Alert.alert("Error", "Failed to delete trip");
      console.error(error);
    }
  }

  return {
    trips,
    loading,
    fetchTrips,
    addTrip,
    deleteTrip,
  };
}
