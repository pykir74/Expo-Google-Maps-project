import { StyleSheet } from "react-native";

export const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 24,
    width: "88%",
    maxWidth: 400,
    alignItems: "stretch",
  },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  coords: { fontSize: 14, color: "#666", marginBottom: 12 },
  description: { fontSize: 14, color: "#333", marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  inputArea: { minHeight: 80, textAlignVertical: "top" as const },
  hint: { fontSize: 12, color: "#888", marginBottom: 16 },
  thumbnail: { width: "100%", height: 160, borderRadius: 8, marginBottom: 16 },
  buttons: { flexDirection: "row", gap: 12, flexWrap: "wrap" as const },
  cancelButton: {
    backgroundColor: "#666",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  confirmButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  editButton: {
    backgroundColor: "#34C759",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  deleteButton: {
    backgroundColor: "#FF3B30",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: { color: "white", fontWeight: "600" },
});
