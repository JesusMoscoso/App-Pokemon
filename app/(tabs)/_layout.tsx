import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Lista de Pokemones",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={size} />
          ),
        }}
      />
       <Tabs.Screen
        name="juego"
        options={{
          title: "Juego",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="play" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
