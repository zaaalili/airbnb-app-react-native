import { Tabs } from "expo-router";
import { Image } from "expo-image"; // Affiche des images optimisées (gère le SVG, cache, etc.)
import { Ionicons } from "@react-native-vector-icons/ionicons"; // Bibliothèque d'icônes

// import { FontAwesome } from "@react-native-vector-icons/font-awesome";
// import { FontAwesome } from "@expo/vector-icons";

export default function MainLayout() {
  return (
    <Tabs
      screenOptions={{
        headerTitle: () => {
          <Image
            source={require("../../assets/airbnb-logo.svg")}
            style={{ width: 30, height: 30 }}
          />;
        },
        tabBarActiveTintColor: "#FF5A5F",
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          headerShown: false,
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          headerShown: false,
          title: "Around me",
          tabBarIcon: ({ color }) => (
            <Ionicons name="location" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          title: "My profile",
          tabBarIcon: ({ color }) => (
            <Ionicons name="person" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
