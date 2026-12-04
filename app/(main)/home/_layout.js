import { Stack } from "expo-router";
import { StyleSheet, View, Text } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";

export default function HomeLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
        headerStyle: styles.header,
        headerTitle: () => (
          <Image
            source={require("../../../assets/airbnb-logo.svg")}
            style={styles.logo}
            contentFit="contain"
          />
        ),
      }}
    >
      <Stack.Screen name="rooms" options={{}} />
      <Stack.Screen
        name="room"
        options={{
          headerLeft: () => (
            <View style={styles.headerLeft}>
              <Ionicons
                name="arrow-back"
                size={24}
                color="#717171"
                onPress={() => {
                  router.back();
                }}
              />
              {/* Mettre un Pressable pour que le texte soit aussi détecté (en plus de l'icone) */}
              {/* <Text style={styles.headerLeftText}>Back</Text> */}
            </View>
          ),
        }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  logo: {
    width: 35,
    height: 35,
    tintColor: "#FF5A5F",
  },
  headerLeft: {
    // flexDirection: "row",
    alignItems: "center",
    // gap: 5,
    // paddingRight: 10,
  },
  // headerLeftText: {
  //   color: "#717171",
  // },
});
