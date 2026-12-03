import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { Image } from "expo-image";

export default function HomeLayout() {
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
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons
                name="arrow-back"
                size={24}
                color="black"
                onPress={() => {
                  router.back();
                }}
              />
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
});
