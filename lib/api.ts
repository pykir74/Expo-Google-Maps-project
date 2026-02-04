import { Platform } from "react-native";

const getBaseUrl = () => {
  if (__DEV__ && Platform.OS === "android") {
    return "http://10.0.2.2:3000";
  }
  return "http://localhost:3000";
};

const BASE_URL = getBaseUrl();

export interface MarkerFromApi {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  coordinates: { latitude: number; longitude: number };
}

export interface CreateMarkerBody {
  title?: string;
  description?: string;
  imageUrl?: string;
  coordinates: { latitude: number; longitude: number };
}

export interface UpdateMarkerBody {
  title?: string;
  description?: string;
  imageUrl?: string;
  coordinates?: { latitude: number; longitude: number };
}

export async function fetchMarkers(): Promise<MarkerFromApi[]> {
  const res = await fetch(`${BASE_URL}/markers`);
  if (!res.ok) throw new Error("Nie udało się pobrać markerów");
  return res.json();
}

export async function createMarker(body: CreateMarkerBody): Promise<MarkerFromApi> {
  const res = await fetch(`${BASE_URL}/markers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Nie udało się dodać markera");
  }
  return res.json();
}

export async function updateMarker(id: string, body: UpdateMarkerBody): Promise<MarkerFromApi> {
  const res = await fetch(`${BASE_URL}/markers/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Nie udało się zaktualizować markera");
  }
  return res.json();
}

export async function deleteMarker(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/markers/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Nie udało się usunąć markera");
}
