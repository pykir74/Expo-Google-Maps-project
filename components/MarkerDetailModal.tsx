import { Image } from "expo-image";
import { Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
import { GestureHandlerRootView, PanGestureHandler, State } from "react-native-gesture-handler";
import Animated, { FadeIn, FadeOut, Layout } from "react-native-reanimated"; // Dodane Reanimated
import type { MarkerModalMode } from "../hooks/useMarkers";
import type { MarkerFromApi } from "../lib/api";
import { modalStyles } from "./shared/modalStyles";

interface MarkerDetailModalProps {
  visible: boolean;
  mode: MarkerModalMode;
  marker: MarkerFromApi | null;
  editTitle: string;
  editDescription: string;
  saving: boolean;
  onEditTitleChange: (value: string) => void;
  onEditDescriptionChange: (value: string) => void;
  onClose: () => void;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onSaveEdit: () => void;
  onDelete: () => void;
}

const SWIPE_THRESHOLD = 100;

export function MarkerDetailModal({
  visible,
  mode,
  marker,
  editTitle,
  editDescription,
  saving,
  onEditTitleChange,
  onEditDescriptionChange,
  onClose,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
}: MarkerDetailModalProps) {
  if (!marker || !visible) return null;

  const onGestureEvent = (event: any) => {
    const { translationX } = event.nativeEvent;
    if (mode === "view") {
      if (translationX > SWIPE_THRESHOLD) {
        onStartEdit();
      } else if (translationX < -SWIPE_THRESHOLD) {
        onDelete();
      }
    }
  };

  return (
    <Modal visible={visible} transparent animationType="none">
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={modalStyles.overlay}>
          <PanGestureHandler
            onHandlerStateChange={(e) => {
              if (e.nativeEvent.state === State.END) {
                onGestureEvent(e);
              }
            }}
          >
            <Animated.View
              entering={FadeIn.duration(3000)}
              exiting={FadeOut.duration(1000)}
              layout={Layout.springify()}
              style={modalStyles.content}
            >
              {mode === "view" ? (
                <>
                  <Text style={[modalStyles.title, { textAlign: 'center' }]}>
                    {marker.title}
                  </Text>
                  <Text style={{ fontSize: 12, color: '#1b1b1b', textAlign: 'center', marginBottom: 10 }}>
                    ← Swipe lewo (usuń) | Swipe prawo (edytuj) →
                  </Text>

                  {marker.description ? (
                    <Text style={modalStyles.description}>Opis: {marker.description}</Text>
                  ) : null}
                  <Image
                    source={{ uri: marker.imageUrl }}
                    style={modalStyles.thumbnail}
                    contentFit="cover"
                  />
                  <View style={modalStyles.buttons}>
                    <TouchableOpacity style={modalStyles.cancelButton} onPress={onClose}>
                      <Text style={modalStyles.buttonText}>Zamknij</Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                <>
                  <Text style={modalStyles.title}>Edycja markera</Text>
                  <TextInput
                    style={modalStyles.input}
                    placeholder="Tytuł"
                    value={editTitle}
                    onChangeText={onEditTitleChange}
                  />
                  <TextInput
                    style={[modalStyles.input, modalStyles.inputArea]}
                    placeholder="Opis"
                    value={editDescription}
                    onChangeText={onEditDescriptionChange}
                    multiline
                  />
                  <View style={modalStyles.buttons}>
                    <TouchableOpacity style={modalStyles.cancelButton} onPress={onCancelEdit}>
                      <Text style={modalStyles.buttonText}>Anuluj</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={modalStyles.confirmButton}
                      onPress={onSaveEdit}
                      disabled={saving}
                    >
                      <Text style={modalStyles.buttonText}>
                        {saving ? "Zapisywanie…" : "Zapisz"}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </Animated.View>
          </PanGestureHandler>
        </View>
      </GestureHandlerRootView>
    </Modal>
  );
}