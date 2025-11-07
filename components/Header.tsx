import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.contentContainer}>
        <View style={styles.textContainer}>
          <Text>Precio seleccionado:</Text>
          <Text>Camisetas seleccionadas:</Text>
        </View>

        <Pressable style={styles.button_delete}>
          <Text style={styles.text_button}>BORRAR TODAS</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "#d0bfff",
    paddingTop: 55,
    paddingBottom: 15,
    paddingHorizontal: 25,
  },
  contentContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textContainer: {
    flexDirection: "column",
  },
  button_delete: {
    backgroundColor: "#0c90a2ff",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  text_button: {
    color: "black",
    fontWeight: "bold",
  },
});

export default Header;
