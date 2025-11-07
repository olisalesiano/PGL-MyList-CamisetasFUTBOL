import React from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getLeagueImage } from "../data/data-leagues";

const Body = (props: any) => {
  const { camisetas, setCamisetas } = props;

  const marcarSeleccionada = (id: string | number) => {
    const nuevas = (camisetas || []).map((c: any) => {
      if (c.id === id) {
        return { ...c, seleccionada: !c.seleccionada };
      }
      return c;
    });
    setCamisetas(nuevas);
  };

  const borrarCamiseta = (id: string | number) => {
    const nuevas = (camisetas || []).filter((c: any) => c.id !== id);
    setCamisetas(nuevas);
  };

  if (!camisetas || camisetas.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          Añade una camiseta nueva para comenzar
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={camisetas}
        keyExtractor={(item: any) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }: { item: any }) => (
          <View
            style={[styles.card, item.seleccionada && styles.cardSeleccionada]}
          >
            <View style={styles.cardContent}>
              <Image
                source={getLeagueImage(item.liga)}
                style={styles.leagueImage}
              />

              <View style={styles.infoContainer}>
                <Text style={styles.camisetaLabel}>Camiseta</Text>
                <Text style={styles.nombre}>{item.nombre}</Text>
                <View style={styles.precioRow}>
                  <Text style={styles.precioLabel}>Precio:</Text>
                  <Text style={styles.precio}>{item.precio}€</Text>
                </View>
              </View>

              <Pressable
                style={styles.deleteButton}
                onPress={() => borrarCamiseta(item.id)}
              >
                <Image
                  source={require("../assets/images/delete.png")}
                  style={styles.deleteIcon}
                />
              </Pressable>

              <Pressable
                style={styles.checkboxContainer}
                onPress={() => marcarSeleccionada(item.id)}
              >
                <View
                  style={[
                    styles.checkbox,
                    item.seleccionada && styles.checkboxSeleccionado,
                  ]}
                >
                  {item.seleccionada && <Text style={styles.checkmark}>✗</Text>}
                </View>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    textAlign: "center",
    padding: 25,
    fontWeight: "bold",
    fontSize: 24,
    color: "#333",
  },
  listContent: { padding: 10, paddingBottom: 20 },
  card: {
    backgroundColor: "#D8B5FF",
    borderRadius: 20,
    padding: 12,
    marginBottom: 10,
    borderWidth: 3,
    borderColor: "#6B4C9A",
  },
  cardSeleccionada: { borderColor: "#6B4C9A" },
  cardContent: { flexDirection: "row", alignItems: "center" },
  leagueImage: {
    width: 80,
    height: 80,
    borderRadius: 15,
    marginRight: 12,
    backgroundColor: "white",
  },
  infoContainer: { flex: 1 },
  camisetaLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 2,
  },
  nombre: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 6,
  },
  precioRow: { flexDirection: "row", alignItems: "center" },
  precioLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginRight: 6,
  },
  precio: { fontSize: 20, fontWeight: "bold", color: "#1a1a1a" },
  deleteButton: { padding: 5, marginRight: 8 },
  deleteIcon: { width: 30, height: 30 },
  checkboxContainer: { padding: 5 },
  checkbox: {
    width: 32,
    height: 32,
    borderWidth: 3,
    borderColor: "#333",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
  },
  checkboxSeleccionado: {
    backgroundColor: "white",
    borderColor: "#d32f2f",
  },
  checkmark: { color: "#d32f2f", fontSize: 24, fontWeight: "bold" },
});

export default Body;
