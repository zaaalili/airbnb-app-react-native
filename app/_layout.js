import { StatusBar } from "expo-status-bar";
import { AuthContextProvider } from "../context/AuthContext";
import RootNavigation from "../navigation/RootNavigation";

export default function RootLayout() {
  return (
    <AuthContextProvider>
      <StatusBar style="dark" />
      <RootNavigation />
    </AuthContextProvider>
  );
}
