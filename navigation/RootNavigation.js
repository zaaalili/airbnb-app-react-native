import { Stack } from "expo-router";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function RootNavigation() {
  const { userToken, userID, isLoading } = useContext(AuthContext);

  // Tant que l'app vérifie si l'utilisateur est déjà connecté (AsyncStorage), on n'affiche rien
  if (isLoading) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false, // Masque l'en-tête
      }}
    >
      <Stack.Protected
        guard={!userToken || !userID}
        redirectTo="(main)/home/rooms"
      >
        <Stack.Screen name="(auth)" options={{}} />
      </Stack.Protected>
      <Stack.Protected guard={userToken && !!userID}>
        <Stack.Screen name="(main)" options={{}} />
      </Stack.Protected>
    </Stack>
  );
}
