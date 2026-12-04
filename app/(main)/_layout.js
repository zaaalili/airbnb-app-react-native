import { Tabs } from "expo-router";
import { StyleSheet } from "react-native"; // <-- 1. Import ajouté
import { Image } from "expo-image";
import { Ionicons } from "@react-native-vector-icons/ionicons";

export default function MainLayout() {
  return (
    <Tabs
      screenOptions={{
        headerTitleAlign: "center",
        headerStyle: styles.header,
        headerTitle: () => (
          <Image
            source={require("../../assets/airbnb-logo.svg")}
            style={styles.logo}
            contentFit="contain"
          />
        ),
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
          title: "Around me",
          tabBarIcon: ({ color }) => (
            <Ionicons name="location" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "My profile",
          tabBarIcon: ({ color }) => (
            <Ionicons name="person" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#fff",
    height: 116,
    borderBottomWidth: 0.1,
    borderBottomColor: "#E0E0E0",
  },
  logo: {
    width: 35,
    height: 35,
    tintColor: "#FF5A5F",
    marginBottom: 11,
  },
});
