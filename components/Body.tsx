import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Body = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.emptyText}>
        Añade una camiseta nueva para comenzar
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    textAlign: "center",
    padding: 25,
    fontWeight: "bold",
    fontSize: 30,
  },
});

export default Body;
