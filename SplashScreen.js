import React from "react";
import { View, Text, Button } from "react-native";

export default function SplashScreen({ navigation }) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#4F46E5",
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          color: "white",
          marginBottom: 20,
        }}
      >
        Selamat Datang
      </Text>

      <Button
        title="Masuk"
        onPress={() => navigation.navigate("Login")}
      />
    </View>
  );
}