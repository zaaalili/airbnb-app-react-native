import { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [userID, setUserID] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Sans AsyncStorage
  //   const authentication = (token, id) => {
  //     if (token) {
  //       setUserToken(token);
  //       setUserID(id);
  //     } else {
  //       setUserToken(null);
  //       setUserID(null);
  //     }
  //   };

  // Au démarrage de l'app : on lit la mémoire du téléphone
  useEffect(() => {
    const checkStoredAuth = async () => {
      try {
        const storedToken = await AsyncStorage.getItem("userToken");
        const storedID = await AsyncStorage.getItem("userID");

        if (storedToken && storedID) {
          setUserToken(storedToken);
          setUserID(storedID);
        }
      } catch (error) {
        console.log("Erreur lecture AsyncStorage :", error);
      } finally {
        setIsLoading(false);
      }
    };
    checkStoredAuth();
  }, []);

  // À la connexion (ou déconnexion si token/id sont null)
  const authentication = async (token, id) => {
    try {
      if (token && id) {
        await AsyncStorage.setItem("userToken", token);
        await AsyncStorage.setItem("userID", id);
        setUserToken(token);
        setUserID(id);
      } else {
        // await AsyncStorage.removeItem("userToken");
        // await AsyncStorage.removeItem("userID");
        await AsyncStorage.multiRemove(["userToken", "userID"]);
        setUserToken(null);
        setUserID(null);
      }
    } catch (error) {
      console.log("Erreur écriture AsyncStorage :", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        authentication,
        userToken: userToken,
        userID: userID,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
