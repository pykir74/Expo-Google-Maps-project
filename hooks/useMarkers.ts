import { createAudioPlayer } from "expo-audio";
import { useCallback, useEffect, useState } from "react";
import { Alert } from "react-native";
import {
  createMarker,
  deleteMarker,
  fetchMarkers,
  updateMarker,
  type CreateMarkerBody,
  type MarkerFromApi,
  type UpdateMarkerBody,
} from "../lib/api";
import { toMapMarkers, type MapMarker } from "../lib/types/markers";

function playPopSound() {
  try {
    const player = createAudioPlayer(require("../app/sounds/pop_sound.mp3"));
    player.addListener("playbackStatusUpdate", (status: { didJustFinish?: boolean }) => {
      if (status.didJustFinish) {
        player.remove();
      }
    });
    player.play();
  } catch {
    // błędy odtwarzania
  }
}

export type MarkerModalMode = "add" | "view" | "edit" | null;

export function useMarkers() {
  const [markers, setMarkers] = useState<MarkerFromApi[]>([]);
  const [mapMarkers, setMapMarkers] = useState<MapMarker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pendingCoordinate, setPendingCoordinate] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<MarkerFromApi | null>(null);
  const [addForm, setAddForm] = useState({ title: "", description: "" });
  const [editForm, setEditForm] = useState({ title: "", description: "" });
  const [saving, setSaving] = useState(false);
  const [mode, setMode] = useState<MarkerModalMode>(null);

  const loadMarkers = useCallback(async () => {
    try {
      setError(null);
      const list = await fetchMarkers();
      setMarkers(list);
      setMapMarkers(toMapMarkers(list));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Błąd ładowania");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMarkers();
  }, [loadMarkers]);

  const handleMapPress = useCallback(
    (event: { coordinates: { latitude?: number; longitude?: number } }) => {
      const { latitude, longitude } = event.coordinates;
      if (latitude != null && longitude != null) {
        setPendingCoordinate({ latitude, longitude });
        setAddForm({ title: "", description: "" });
        setMode("add");
      }
    },
    []
  );

  const handleMarkerPress = useCallback(
    (event: { id?: string }) => {
      const id = event.id;
      if (!id) return;
      const m = markers.find((x) => x.id === id);
      if (m) {
        setSelectedMarker(m);
        setEditForm({ title: m.title, description: m.description });
        setMode("view");
      }
    },
    [markers]
  );

  const confirmAdd = useCallback(async () => {
    if (!pendingCoordinate) return;
    setSaving(true);
    try {
      const body: CreateMarkerBody = {
        title: addForm.title.trim() || "Bez tytułu",
        description: addForm.description.trim(),
        coordinates: pendingCoordinate,
      };
      await createMarker(body);
      await loadMarkers();
      setPendingCoordinate(null);
      setMode(null);
      playPopSound();
    } catch (e) {
      Alert.alert("Błąd", e instanceof Error ? e.message : "Nie udało się dodać markera");
    } finally {
      setSaving(false);
    }
  }, [pendingCoordinate, addForm, loadMarkers]);

  const cancelAdd = useCallback(() => {
    setPendingCoordinate(null);
    setMode(null);
  }, []);

  const startEdit = useCallback(() => setMode("edit"), []);
  const cancelEdit = useCallback(() => setMode("view"), []);

  const saveEdit = useCallback(async () => {
    if (!selectedMarker) return;
    setSaving(true);
    try {
      const body: UpdateMarkerBody = {
        title: editForm.title.trim() || selectedMarker.title,
        description: editForm.description.trim(),
      };
      await updateMarker(selectedMarker.id, body);
      await loadMarkers();
      setSelectedMarker(null);
      setMode(null);
    } catch (e) {
      Alert.alert("Błąd", e instanceof Error ? e.message : "Nie udało się zapisać");
    } finally {
      setSaving(false);
    }
  }, [selectedMarker, editForm, loadMarkers]);

  const handleDelete = useCallback(() => {
    if (!selectedMarker) return;
    Alert.alert("Usuń marker", "Czy na pewno chcesz usunąć ten marker?", [
      { text: "Anuluj", style: "cancel" },
      {
        text: "Usuń",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteMarker(selectedMarker.id);
            await loadMarkers();
            setSelectedMarker(null);
            setMode(null);
          } catch (e) {
            Alert.alert("Błąd", e instanceof Error ? e.message : "Nie udało się usunąć");
          }
        },
      },
    ]);
  }, [selectedMarker, loadMarkers]);

  const closeDetail = useCallback(() => {
    setSelectedMarker(null);
    setMode(null);
  }, []);

  return {
    markers,
    mapMarkers,
    loading,
    error,
    pendingCoordinate,
    selectedMarker,
    addForm,
    setAddForm,
    editForm,
    setEditForm,
    saving,
    mode,
    loadMarkers,
    handleMapPress,
    handleMarkerPress,
    confirmAdd,
    cancelAdd,
    startEdit,
    cancelEdit,
    saveEdit,
    handleDelete,
    closeDetail,
  };
}
