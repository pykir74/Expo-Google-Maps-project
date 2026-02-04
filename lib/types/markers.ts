import type { MarkerFromApi } from "../api";

export type MapMarker = {
  id: string;
  coordinates: { latitude: number; longitude: number };
  title: string;
  snippet?: string;
};

export function toMapMarkers(list: MarkerFromApi[]): MapMarker[] {
  return list.map((m) => ({
    id: m.id,
    coordinates: m.coordinates,
    title: m.title,
    snippet: m.description || undefined,
  }));
}
