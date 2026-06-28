import React from "react";
import { View, Text } from "react-native";

export default function AboutScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 28, fontWeight: "bold" }}>
        About
      </Text>

      <Text style={{ marginTop: 20 }}>
        Nama : Ewdin Langoday
      </Text>

      <Text>
        NIM : (240403010029)
      </Text>

      <Text>
        Mata Kuliah : mobile
      </Text>

      <Text>
        Universitas : (universitas pgri kanjuruhan malang)
      </Text>
    </View>
  );
}