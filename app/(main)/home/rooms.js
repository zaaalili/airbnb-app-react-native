import { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  ActivityIndicator,
} from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import axios from "axios";

export default function RoomsScreen() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Récupération des logements depuis l'API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/rooms",
        );
        // console.log(response.data);
        setData(response.data);
        setIsLoading(false); // À désactiver pour vérifier ActivityIndicator
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  // Fonction pour afficher les étoiles de notation (rating)
  const ratingStars = (ratingValue) => {
    const starsTab = [];
    for (let i = 1; i <= 5; i++) {
      starsTab.push(
        <Ionicons
          key={i}
          name="star"
          size={20}
          color={i <= ratingValue ? "#FFB101" : "#9E9E9E"}
        />,
      );
    }
    return starsTab;
  };

  return isLoading ? (
    <ActivityIndicator style={{ flex: 1 }} size="large" color="#FF5A5F" />
  ) : (
    <View style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        // style={{ width: "100%" }}
        data={data}
        keyExtractor={(item) => {
          return item._id;
        }}
        renderItem={({ item, index }) => {
          return (
            <Link href={`home/room?id=${item._id}`}>
              <View style={styles.roomSection}>
                <View style={styles.roomImageContainer}>
                  <Image
                    style={styles.backgroundImage}
                    source={{
                      uri:
                        index < 4
                          ? data[1].photos[index].url
                          : data[3].photos[0].url,
                    }}
                  />
                  <Text style={styles.price}>{item.price} €</Text>
                </View>
                <View style={styles.roomDetails}>
                  <View style={styles.leftRoomDetails}>
                    <Text style={styles.roomTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <View style={styles.rating}>
                      <View style={styles.starsRow}>
                        {ratingStars(item.ratingValue)}
                      </View>
                      <Text style={styles.reviews}>{item.reviews} reviews</Text>
                    </View>
                  </View>
                  <Image
                    style={styles.hostAvatar}
                    source={{ uri: item.user.account.photo.url }}
                  />
                </View>
              </View>
            </Link>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  roomSection: {
    width: "100%",
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  roomImageContainer: {
    width: "100%",
    height: 220,
    position: "relative",
  },
  backgroundImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  price: {
    backgroundColor: "#000",
    color: "#fff",
    fontSize: 24,
    width: 100,
    padding: 15,
    borderTopRightRadius: 25,
    borderBottomRightRadius: 25,
    textAlign: "center",
    bottom: 80,
  },
  roomDetails: {
    flexDirection: "row",
    gap: 15,
    width: "100%",
    marginTop: 15,
  },
  leftRoomDetails: {
    flex: 1,
  },
  hostAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  roomTitle: {
    fontSize: 20,
    marginBottom: 10,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  starsRow: {
    flexDirection: "row",
    gap: 2,
  },
  reviews: {
    color: "#717171",
    fontSize: 16,
  },
});
