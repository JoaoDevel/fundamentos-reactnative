import { Text, View, StyleSheet } from "react-native";
import { router } from "expo-router";
import { Button } from "../../components/button";

export default function Dashboard() {
  return (
    <View style={style.container}>
      <Text style={style.title}>Ola dashboard</Text>
      <Button title="voltar" onPress={() => router.back()} />
    </View>
  );
}

export const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
