import React, { useState } from "react";
<<<<<<< Updated upstream
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

const Footer = () => {
  const [modalVisible, setModalVisible] = useState(false);
=======
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Camiseta } from "../App";
import { leagues } from "../data/data-leagues";

interface FooterProps {
  camisetas: Camiseta[];
  setCamisetas: React.Dispatch<React.SetStateAction<Camiseta[]>>;
}

const Footer = ({ camisetas, setCamisetas }: FooterProps) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [nombre, setNombre] = useState("");
  const [ligaSeleccionada, setLigaSeleccionada] = useState("");
  const [precio, setPrecio] = useState("");

  const handleCrear = () => {
    if (!nombre || !ligaSeleccionada || !precio) return;

    const nueva: Camiseta = {
      id: Date.now().toString(),
      nombre,
      liga: ligaSeleccionada,
      precio: parseFloat(precio),
      seleccionada: false,
    };

    setCamisetas([...camisetas, nueva]);

    // limpiar y cerrar
    setNombre("");
    setLigaSeleccionada("");
    setPrecio("");
    setModalVisible(false);
  };

>>>>>>> Stashed changes
  return (
    <View style={styles.container}>
      <Pressable onPress={() => setModalVisible(true)}>
        <Text style={styles.buttonText}>Añadir Camiseta</Text>
      </Pressable>
<<<<<<< Updated upstream
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text>Hello World!</Text>
            <Pressable onPress={() => setModalVisible(!modalVisible)}>
              <Text>Hide Modal</Text>
            </Pressable>
=======

      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nueva Camiseta</Text>

            <TextInput
              style={styles.input}
              placeholder="Nombre de camiseta..."
              value={nombre}
              onChangeText={setNombre}
            />

            <Text style={styles.label}>Selecciona la liga:</Text>
            <ScrollView style={styles.ligasContainer}>
              {leagues.map((liga) => (
                <Pressable
                  key={liga.id}
                  style={[
                    styles.ligaOption,
                    ligaSeleccionada === liga.name && styles.ligaSeleccionada,
                  ]}
                  onPress={() => setLigaSeleccionada(liga.name)}
                >
                  <View
                    style={[
                      styles.radioButton,
                      ligaSeleccionada === liga.name &&
                        styles.radioButtonSeleccionado,
                    ]}
                  >
                    {ligaSeleccionada === liga.name && (
                      <View style={styles.radioButtonInner} />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.ligaText,
                      ligaSeleccionada === liga.name &&
                        styles.ligaTextSeleccionada,
                    ]}
                  >
                    {liga.name}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            <TextInput
              style={styles.input}
              placeholder="Precio en euros..."
              value={precio}
              onChangeText={setPrecio}
            />

            <View style={styles.buttonRow}>
              <Pressable
                style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                onPress={() => {
                  setModalVisible(false);
                  setNombre("");
                  setLigaSeleccionada("");
                  setPrecio("");
                }}
              >
                <Text>Cancelar</Text>
              </Pressable>

              <Pressable
                style={[
                  styles.modalButton,
                  { backgroundColor: "#0D47A1" },
                  (!nombre || !ligaSeleccionada || !precio) &&
                    styles.modalButtonDisabled,
                ]}
                onPress={handleCrear}
                disabled={!nombre || !ligaSeleccionada || !precio}
              >
                <Text style={{ color: "white" }}>Crear</Text>
              </Pressable>
            </View>
>>>>>>> Stashed changes
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
<<<<<<< Updated upstream
    backgroundColor: "#0D47A1",
    padding: 25,
    alignItems: "center",
    justifyContent: "center",
    height: 100,
  },
  buttonText: {
    fontSize: 18,
    color: "white",
  },
  modalContainer: {
    backgroundColor: "rgba(0,0,0,0.5)",
    height: "100%",
=======
    backgroundColor: "#00CED1",
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontSize: 18,
    color: "#1a1a1a",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  modalContainer: {
    backgroundColor: "rgba(0,0,0,0.5)",
    flex: 1,
>>>>>>> Stashed changes
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
<<<<<<< Updated upstream
=======
    width: "85%",
    maxHeight: "80%",
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#1A237E",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    padding: 10,
    marginVertical: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
    marginBottom: 8,
    color: "#333",
  },
  ligasContainer: {
    maxHeight: 200,
    marginBottom: 10,
  },
  ligaOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    marginVertical: 4,
    backgroundColor: "white",
  },
  ligaSeleccionada: {
    backgroundColor: "#E3F2FD",
    borderColor: "#0D47A1",
    borderWidth: 2,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  radioButtonSeleccionado: {
    borderColor: "#0D47A1",
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#0D47A1",
  },
  ligaText: {
    fontSize: 16,
    color: "#333",
  },
  ligaTextSeleccionada: {
    fontWeight: "600",
    color: "#0D47A1",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  modalButton: {
    padding: 10,
    borderRadius: 5,
    flex: 1,
    alignItems: "center",
    marginHorizontal: 5,
  },
  modalButtonDisabled: {
    opacity: 0.5,
>>>>>>> Stashed changes
  },
});

export default Footer;
