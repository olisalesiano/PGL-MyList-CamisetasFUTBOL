import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.contentContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.text}>Precio seleccionado:</Text>
          <Text style={styles.text}>Camisetas seleccionadas:</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "#1A237E",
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
  text: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    margin: 2.5,
  },
});

export default Header;
