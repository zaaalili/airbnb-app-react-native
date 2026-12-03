import { useState, useContext } from "react";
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
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Link } from "expo-router";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

export default function SignUpScreen() {
  const { authentication } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [description, setDescription] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // console.log(email, username, description, password, confirmPassword); // Vérification dans le terminal que les champs sont bien mis à jour

  const handleSignup = async () => {
    setErrorMessage(""); // On réinitialise l'erreur précédente à chaque clic

    if (!email || !username || !description || !password || !confirmPassword) {
      setErrorMessage("Please fill all fields");
      return; // Arrête la fonction ici si un champ est vide
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return; // Arrête la fonction ici si les mots de passe sont différents
    }

    try {
      setIsLoading(true);
      // // ⚠️ Simule une connexion pour tester le spinner
      // await new Promise((resolve) => setTimeout(resolve, 3000));

      const { data } = await axios.post(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/sign_up",
        {
          email,
          username,
          description,
          password,
        },
      );
      console.log(data);

      if (data.token) {
        setErrorMessage("");
        authentication(data.token, data.id);
        Alert.alert(
          "Registration successful",
          "Your account has been created!",
        );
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
          <Text style={styles.title}>Sign up</Text>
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
            returnKeyType="done" // Affiche le bouton "Suivant" sur le clavier
          />
          <TextInput
            style={styles.input}
            placeholder="username"
            placeholderTextColor="#C7C7CD"
            value={username}
            onChangeText={(text) => {
              setUsername(text);
            }}
            autoCapitalize="none" // Empêche la majuscule automatique
            autoCorrect={false} // Désactive le correcteur orthographique
            autoComplete="username" // Active le remplissage auto (iOS & Android)
            keyboardType="email-address" // Affiche le clavier avec "@" et "."
            returnKeyType="done" // Affiche le bouton "Suivant" sur le clavier
          />
          <TextInput
            style={styles.inputDescription}
            placeholder="Describe yourself in a few words..."
            placeholderTextColor="#C7C7CD"
            value={description}
            onChangeText={(text) => {
              setDescription(text.replace(/\n/g, " ").replace(/ {2,}/g, " ")); // Empêche tout saut de ligne (même en copiant-collant)
            }}
            multiline={true} // Permet d'écrire sur plusieurs lignes
            numberOfLines={4} // Définit le nombre de lignes visibles par défaut (surtout sur Android)
            maxLength={200} // Limite la saisie à 200 caractères
            textAlignVertical="top" // Aligne le texte en haut à gauche sur Android (iOS déjà par défaut)
            returnKeyType="done" // Affiche "Terminé" à la place de la touche Entrée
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
              secureTextEntry={!showPassword} // Masque la confirmation du mot de passe
              autoCapitalize="none" // Empêche la majuscule automatique
              autoCorrect={false} // Désactive le correcteur orthographique
              autoComplete="new-password" // Indique un nouveau mot de passe (iOS & Android)
              returnKeyType="done" // Affiche le bouton "Suivant" sur le clavier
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
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.input}
              placeholder="confirm password"
              placeholderTextColor="#C7C7CD"
              value={confirmPassword}
              onChangeText={(text) => {
                setConfirmPassword(text);
              }}
              secureTextEntry={!showConfirmPassword} // Masque le texte saisi pour la confirmation du mot de passe
              autoCapitalize="none" // Empêche la majuscule automatique
              autoCorrect={false} // Désactive le correcteur orthographique
              autoComplete="new-password" // Indique un nouveau mot de passe (iOS & Android)
              returnKeyType="done" // Affiche le bouton "Suivant" sur le clavier
            />
            <Pressable
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              style={styles.buttonEyeIcon}
            >
              <Ionicons
                style={styles.eyeIcon}
                name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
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
            onPress={handleSignup}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#FF5A5F" />
            ) : (
              <Text style={styles.buttonText}>Sign up</Text>
            )}
          </TouchableOpacity>

          <Link href="/login" style={styles.link}>
            <Text style={styles.linkText}>
              Already have an account? Sign in
            </Text>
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
    marginBottom: 20,
  },
  title: {
    color: "#9E9E9E",
    fontSize: 24,
    fontWeight: "bold",
  },
  inputsSection: {
    width: "100%",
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
  inputDescription: {
    backgroundColor: "#fff",
    color: "#000",
    fontSize: 16,
    width: "100%",
    height: 100,
    borderWidth: 1.5,
    borderColor: "#FF5A5F",
    padding: 10,
    marginTop: 15,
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
    elevation: 3,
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
