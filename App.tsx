import { useState } from "react";
import { StyleSheet, View } from "react-native";
import Body from "./components/Body";
import Footer from "./components/Footer";
import Header from "./components/Header";

export interface Camiseta {
  id: string;
  nombre: string;
  liga: string;
  precio: number;
  seleccionada: boolean;
}

export default function App() {
  const [camisetas, setCamisetas] = useState<Camiseta[]>([]);

  return (
    <View style={styles.container}>
      <Header camisetas={camisetas} />
      <Body camisetas={camisetas} setCamisetas={setCamisetas} />
      <Footer camisetas={camisetas} setCamisetas={setCamisetas} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});
