import { useState, useContext } from "react"; // Hook React pour stocker et mettre à jour des données (ex: email, password)
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons"; // Bibliothèque d'icônes
import { Link } from "expo-router"; // Permet de naviguer vers une autre page (équivalent de la balise <a>)
import { Image } from "expo-image"; // Affiche des images optimisées (gère le SVG, cache, etc.)
import { SafeAreaView } from "react-native-safe-area-context"; // Évite que le contenu passe sous l'encoche (notch) ou la barre du bas
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"; // Conteneur défilant remonte écran pour éviter que le clavier ne masque les champs
import axios from "axios"; // Permet d'envoyer des requêtes HTTP vers l'API
import { AuthContext } from "../../context/AuthContext";

export default function LogInScreen() {
  const { authentication } = useContext(AuthContext);

  const [email, setEmail] = useState("nono@airbnb-api.com");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // console.log(email, password); // Vérification dans le terminal que les champs sont bien mis à jour lorsque l'utilisateur tape du texte

  const handleLogin = async () => {
    if (!email || !password) {
      setErrorMessage("Please fill all fields");
      return; // Arrête la fonction ici si un champ est vide
    }
    try {
      setIsLoading(true);
      // // ⚠️ Simule une connexion pour tester le spinner
      // await new Promise((resolve) => setTimeout(resolve, 3000));

      const { data } = await axios.post(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/log_in",
        {
          email,
          password,
        },
      );
      console.log(data);

      if (data.token) {
        setErrorMessage("");
        authentication(data.token, data.id); // On stocke le token + id dans le contexte global pour l'utiliser dans toute l'application
        Alert.alert("Login successful", "You are now logged in!");
      }
    } catch (error) {
      console.log(error.response?.data || error.message); // Voir la vraie erreur dans le terminal
      setErrorMessage(
        error.response?.data?.error ||
          "An error occurred. Please try again or later.",
      ); // Erreur API ou message secours (ex: hors-ligne)
    } finally {
      setIsLoading(false); // Désactive le chargement dans tous les cas (succès ou erreur)
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        {/* BLOC 1 : LOGO */}
        <View style={styles.logoSection}>
          <Image
            source={require("../../assets/airbnb-logo.svg")}
            style={styles.logo}
            contentFit="contain"
          />
          <Text style={styles.title}>Sign in</Text>
        </View>

        {/* BLOC 2 : CHAMPS DE SAISIE / INPUTS */}
        <View style={styles.inputsSection}>
          <TextInput
            style={styles.input}
            placeholder="email"
            placeholderTextColor="#C7C7CD"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
            }}
            autoCapitalize="none" // Empêche la majuscule automatique
            autoCorrect={false} // Désactive le correcteur orthographique
            autoComplete="email" // Active le remplissage auto (iOS & Android)
            keyboardType="email-address" // Affiche le clavier avec "@" et "."
            returnKeyType="next" // Affiche le bouton "Suivant" sur le clavier
          />
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.input}
              placeholder="password"
              placeholderTextColor="#C7C7CD"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
              }}
              secureTextEntry={!showPassword} // Masque le texte saisi pour le mot de passe
              autoCapitalize="none" // Empêche la majuscule automatique
              autoCorrect={false} // Désactive le correcteur orthographique
              autoComplete="current-password" // Active le remplissage auto du mot de passe (iOS & Android)
              returnKeyType="done" // Affiche le bouton "Terminé" sur le clavier
            />
            <Pressable
              onPress={() => setShowPassword(!showPassword)}
              style={styles.buttonEyeIcon}
            >
              <Ionicons
                style={styles.eyeIcon}
                name={showPassword ? "eye-off-outline" : "eye-outline"}
              />
            </Pressable>
          </View>
        </View>

        {/* BLOC 3 : MESSAGE D'ERREUR + BOUTONS D'ACTION */}
        <View style={styles.actionsSection}>
          <View style={styles.errorContainer}>
            {errorMessage ? (
              <Text style={styles.errorMessage}>{errorMessage}</Text>
            ) : null}
          </View>

          <TouchableOpacity
            style={[styles.button, isLoading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#FF5A5F" />
            ) : (
              <Text style={styles.buttonText}>Sign in</Text>
            )}
          </TouchableOpacity>

          <Link href="/signup" style={styles.link}>
            <Text style={styles.linkText}>No account? Register</Text>
          </Link>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: 20,
    paddingHorizontal: 50,
  },
  logoSection: {
    alignItems: "center",
  },
  logo: {
    width: 80,
    height: 80,
    tintColor: "#FF5A5F",
    marginBottom: 10,
  },
  title: {
    color: "#9E9E9E",
    fontSize: 24,
    fontWeight: "bold",
  },
  inputsSection: {
    width: "100%", // 👈 Empêche les inputs de rétrécir ou bouger
  },
  input: {
    backgroundColor: "#fff",
    color: "#000",
    fontSize: 16,
    borderBottomWidth: 1.5,
    borderBottomColor: "#FF5A5F",
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 0,
    marginBottom: 15,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  buttonEyeIcon: {
    position: "absolute",
    right: 5,
    top: 10,
  },
  eyeIcon: {
    fontSize: 22,
    color: "#717171",
  },
  actionsSection: {
    width: "100%",
    alignItems: "center",
  },
  errorContainer: {
    height: 20,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  errorMessage: {
    fontSize: 14,
    textAlign: "center",
    color: "#FF2C2C",
  },
  button: {
    backgroundColor: "#FF5A5F",
    borderRadius: 20,
    width: "60%",
    paddingVertical: 10,
    paddingHorizontal: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 2,
  },
  buttonDisabled: {
    opacity: 0.9,
    backgroundColor: "#fff",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  linkText: {
    color: "#9E9E9E",
    fontSize: 16,
  },
});
