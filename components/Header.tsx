import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Camiseta } from "../App";

interface HeaderProps {
  camisetas: Camiseta[];
}

const Header = ({ camisetas }: HeaderProps) => {
  const camisetasSeleccionadas = camisetas.filter((c) => c.seleccionada);
  const precioTotal = camisetasSeleccionadas.reduce(
    (total, c) => total + c.precio,
    0
  );
  const cantidadSeleccionada = camisetasSeleccionadas.length;

  return (
    <View style={styles.headerContainer}>
      <View style={styles.contentContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.text}>Precio seleccionado: {precioTotal}€</Text>
          <Text style={styles.text}>
            Camisetas seleccionadas: {cantidadSeleccionada}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "#A8D8EA",
    paddingTop: 55,
    paddingBottom: 12,
    paddingHorizontal: 20,
  },
  contentContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textContainer: {
    flexDirection: "column",
  },
  text: {
    color: "#1a1a1a",
    fontSize: 16,
    fontWeight: "bold",
    margin: 2,
  },
});

export default Header;
