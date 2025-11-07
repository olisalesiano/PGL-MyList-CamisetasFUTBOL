import { StyleSheet, View } from "react-native";
import Body from "./components/Body";
import Footer from "./components/Footer";
import Header from "./components/Header";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.componentWrapper}>
        <Header />
      </View>
      <View style={styles.componentWrapper}>
        <Body />
      </View>
      <View style={styles.componentWrapper}>
        <Footer />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    backgroundColor: "black",
  },
  componentWrapper: {
    margin: 1,
  },
});
