import { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useLocalSearchParams } from "expo-router";
import axios from "axios";

export default function RoomScreen() {
  const { id } = useLocalSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [showFullDescription, setShowFullDescription] = useState(false);

  // Récupération des détails du logement depuis l'API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/rooms/${id}`,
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
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.roomSection}>
        <View style={styles.roomImageContainer}>
          <Image
            style={styles.backgroundImage}
            source={{
              uri: "https://a2.muscache.com/im/pictures/a560cdc0-425d-4d7b-ab8a-f98481eeb23f.jpg",
            }}
            // source={{ uri: data.photos[0].url }}
          />
          <Text style={styles.price}>{data.price} €</Text>
        </View>

        <View style={styles.roomDetails}>
          <View style={styles.leftRoomDetails}>
            <Text style={styles.roomTitle}>{data.title}</Text>
            <View style={styles.rating}>
              <View style={styles.starsRow}>
                {ratingStars(data.ratingValue)}
              </View>
              <Text style={styles.reviews}>{data.reviews} reviews</Text>
            </View>
          </View>
          <Image
            style={styles.hostAvatar}
            source={{ uri: data.user.account.photo.url }}
          />
        </View>

        <Text
          style={styles.description}
          numberOfLines={showFullDescription ? 0 : 3}
        >
          {data.description}
        </Text>

        <Pressable
          style={styles.showMore}
          onPress={() => setShowFullDescription(!showFullDescription)}
        >
          <Text style={styles.showMoreText}>
            {showFullDescription ? "Show less" : "Show more"}
          </Text>
          <Ionicons
            name={showFullDescription ? "caret-up" : "caret-down"}
            size={16}
            color="#717171"
          />
        </Pressable>
      </View>
    </ScrollView>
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
    // borderBottomWidth: 1,
    // borderBottomColor: "#E0E0E0",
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
    lineHeight: 28,
    marginBottom: 10,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 15,
  },
  starsRow: {
    flexDirection: "row",
    gap: 2,
  },
  reviews: {
    color: "#717171",
    fontSize: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 20,
    textAlign: "justify",
    marginBottom: 10,
  },
  showMore: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 15,
  },
  showMoreText: {
    color: "#717171",
  },
});
