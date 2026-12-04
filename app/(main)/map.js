import { useState, useEffect } from "react";
import { StyleSheet, ActivityIndicator } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import axios from "axios";
import { useRouter } from "expo-router";

export default function MapScreen() {
  const router = useRouter();

  // const [error, setError] = useState(); // À mettre en place
  const [isLoading, setIsLoading] = useState(true);
  const [coords, setCoords] = useState();
  const [data, setData] = useState([]);

  useEffect(() => {
    const askPermission = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status === "granted") {
        let location = await Location.getCurrentPositionAsync({});

        const userCoords = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        };
        setCoords(userCoords);

        // Appel API avec les coordonnées GPS
        const response = await axios.get(
          "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/rooms/around",
          {
            params: userCoords,
          },
        );
        console.log(response.data);
        setData(response.data);
      } else {
        setError(true);
      }
      setIsLoading(false);
    };
    askPermission();
  }, []);

  return isLoading ? (
    <ActivityIndicator style={{ flex: 1 }} size="large" color="#FF5A5F" />
  ) : (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: 48.856614,
        longitude: 2.3522219,
        latitudeDelta: 0.2,
        longitudeDelta: 0.2,
      }}
      showsUserLocation={true}
    >
      {data.map((item) => {
        return (
          <Marker
            key={item._id}
            coordinate={{
              latitude: item.location[1], // = latitude
              longitude: item.location[0], // = longitude
            }}
            title={item.title}
            description={`${item.price} € - 🔍 Tap to view room`}
            onCalloutPress={() => {
              router.push(`/home/room?id=${item._id}`);
            }}
          />
        );
      })}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    width: "100%",
    height: "100%",
  },
});
