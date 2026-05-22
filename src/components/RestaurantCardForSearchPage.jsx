import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useNavigation } from "@react-navigation/native";

const RestaurantCardForSearchPage = ({ item }) => {
  const navigation = useNavigation();
  return (
    <Pressable
      style={styles.card}
      onPress={() =>
        navigation.navigate("RestaurantDetail", { restaurantId: item.resId })
      }
    >
      <Image
        source={{ uri: item.resImage }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text style={styles.title}>{item.resName}</Text>
        <View style={styles.feedbackSection}>
          <Text
            style={{
              alignItems: "center",
              gap: 5,
            }}
          >
            <AntDesign name="star" size={16} color="#fd832f" /> {item.resRating}
          </Text>
          <Text style={styles.subtitle}>
            {item.resItems.length} items available
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

export default RestaurantCardForSearchPage;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    elevation: 4,
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
    gap: 10,
    height: 100,
  },

  image: {
    width: "40%",
    height: "100%",
    borderRadius: 10,
  },

  content: {
    paddingHorizontal: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
  },

  subtitle: {
    marginTop: 4,
    color: "gray",
  },
  feedbackSection: {},
});
