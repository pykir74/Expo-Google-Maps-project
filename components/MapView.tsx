import { GoogleMaps } from "expo-maps";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import type { MapMarker } from "../lib/types/markers";

interface MapViewProps {
  markers: MapMarker[];
  loading: boolean;
  error: string | null;
  markerCount: number;
  onMapClick: (event: { coordinates: { latitude?: number; longitude?: number } }) => void;
  onMarkerClick: (event: { id?: string }) => void;
}

const DEFAULT_CAMERA = {
  coordinates: { latitude: 52.4064, longitude: 16.9252 },
  zoom: 10,
} as const;

export function MapView({
  markers,
  loading,
  error,
  markerCount,
  onMapClick,
  onMarkerClick,
}: MapViewProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mapa markerów - aktywne: {markerCount}</Text>
      <Text style={styles.info}>Kliknij na mapę aby dodać nowy marker</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <View style={styles.mapContainer}>
          <GoogleMaps.View
            style={styles.map}
            colorScheme={"DARK" as any}
            cameraPosition={DEFAULT_CAMERA}
            markers={markers}
            onMapClick={onMapClick}
            onMarkerClick={onMarkerClick}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: 60,
    paddingBottom: 20, textAlign: "center", fontSize: 20,
    backgroundColor: "#2e2e2e",
    color: "#f7f7f7"
  },
  info: {
    textAlign: "center",
    paddingTop: 5,
    paddingBottom: 5,
  },
  error: { color: "red", textAlign: "center", padding: 8 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  mapContainer: { flex: 1 },
  map: { width: "100%", height: "100%" },
});
