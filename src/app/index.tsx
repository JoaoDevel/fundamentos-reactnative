import { View, Text, StyleSheet, Alert } from "react-native";
import { Button } from "../components/button";
import { Input } from "../components/input";
import { router } from "expo-router";

import { useState } from "react";

export default function Index() {
  const [name, setName] = useState("");

  const handleNext = () => {
    router.navigate("./dashboard");
  };
  return (
    <View style={style.container}>
      <Text style={style.title}>Ola, {name}</Text>
      <Input onChangeText={setName} />
      <Button title="Clique aqui" onPress={handleNext} activeOpacity={0.3} />
    </View>
  );
}

// Definindo estilos
const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 15,
    backgroundColor: "white",
    gap: 7,
  },

  title: {
    color: "black",
    fontSize: 25,
    fontWeight: "bold",
  },
});
