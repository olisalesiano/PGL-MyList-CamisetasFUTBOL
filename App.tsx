import { Text, View } from "react-native";
import Header from "./components/Header";

export default function App() {
  return (
    <View>
      <Header />
      <Text style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        ¡Hola desde App.tsx!
      </Text>
    </View>
  );
}
