import { Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
import { modalStyles } from "./shared/modalStyles";

interface AddMarkerModalProps {
  visible: boolean;
  coordinate: { latitude: number; longitude: number } | null;
  title: string;
  description: string;
  saving: boolean;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
}

export function AddMarkerModal({
  visible,
  coordinate,
  title,
  description,
  saving,
  onTitleChange,
  onDescriptionChange,
  onCancel,
  onConfirm,
}: AddMarkerModalProps) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={modalStyles.overlay}>
        <View style={modalStyles.content}>
          <Text style={modalStyles.title}>Nowy marker</Text>
          {coordinate && (
            <Text style={modalStyles.coords}>
              {coordinate.latitude.toFixed(4)}, {coordinate.longitude.toFixed(4)}
            </Text>
          )}
          <TextInput
            style={modalStyles.input}
            placeholder="Tytuł"
            value={title}
            onChangeText={onTitleChange}
          />
          <TextInput
            style={[modalStyles.input, modalStyles.inputArea]}
            placeholder="Opis"
            value={description}
            onChangeText={onDescriptionChange}
            multiline
            numberOfLines={3}
          />
          <Text style={modalStyles.hint}>Zdjęcie zostanie wylosowane z Lorem Picsum.</Text>
          <View style={modalStyles.buttons}>
            <TouchableOpacity style={modalStyles.cancelButton} onPress={onCancel}>
              <Text style={modalStyles.buttonText}>Anuluj</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={modalStyles.confirmButton}
              onPress={onConfirm}
              disabled={saving}
            >
              <Text style={modalStyles.buttonText}>{saving ? "Zapisywanie…" : "Dodaj"}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
