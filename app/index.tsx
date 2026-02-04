import { Stack } from "expo-router";
import { View } from "react-native";
import { AddMarkerModal } from "../components/AddMarkerModal";
import { MapView } from "../components/MapView";
import { MarkerDetailModal } from "../components/MarkerDetailModal";
import { useMarkers } from "../hooks/useMarkers";

export default function Index() {
  const {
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
    handleMapPress,
    handleMarkerPress,
    confirmAdd,
    cancelAdd,
    startEdit,
    cancelEdit,
    saveEdit,
    handleDelete,
    closeDetail,
  } = useMarkers();

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />
      <MapView
        markers={mapMarkers}
        loading={loading}
        error={error}
        markerCount={markers.length}
        onMapClick={handleMapPress}
        onMarkerClick={handleMarkerPress}
      />

      <AddMarkerModal
        visible={mode === "add" && pendingCoordinate !== null}
        coordinate={pendingCoordinate}
        title={addForm.title}
        description={addForm.description}
        saving={saving}
        onTitleChange={(t) => setAddForm((f) => ({ ...f, title: t }))}
        onDescriptionChange={(t) => setAddForm((f) => ({ ...f, description: t }))}
        onCancel={cancelAdd}
        onConfirm={confirmAdd}
      />

      <MarkerDetailModal
        visible={mode === "view" || mode === "edit"}
        mode={mode}
        marker={selectedMarker}
        editTitle={editForm.title}
        editDescription={editForm.description}
        saving={saving}
        onEditTitleChange={(t) => setEditForm((f) => ({ ...f, title: t }))}
        onEditDescriptionChange={(t) => setEditForm((f) => ({ ...f, description: t }))}
        onClose={closeDetail}
        onStartEdit={startEdit}
        onCancelEdit={cancelEdit}
        onSaveEdit={saveEdit}
        onDelete={handleDelete}
      />
    </View>
  );
}
