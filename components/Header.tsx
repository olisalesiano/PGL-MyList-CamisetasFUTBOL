import React from "react";
import { Button, Text, View } from "react-native";

const Header = () => {
  return (
    <View>
      <View>
        <Text>Precio seleccionado:</Text>
      </View>
      <View>
        <Text>Camisetas seleccionadas:</Text>
      </View>
      <Button title="Press me" color="#f194ff" />
    </View>
  );
};

export default Header;
