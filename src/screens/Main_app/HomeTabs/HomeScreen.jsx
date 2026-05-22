import {
  FlatList,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
  ImageBackground,
  Dimensions,
  Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import restaurantsData from "../../../restaurantsData/restaurantsData";
import RestaurantCard from "../../../components/RestaurantCard";
import { useState } from "react";
import PagerView from "react-native-pager-view";
import Feather from "@expo/vector-icons/Feather";

const { width } = Dimensions.get("window");

// Mock offer data using food-themed backgrounds
const OFFERS = [
  {
    id: "1",
    title: "50% OFF",
    subtitle: "On your first 3 orders",
    code: "USE CODE: WELCOME50",
    bgImage:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop",
    overlayColor: "rgba(106, 41, 0, 0.4)", // Deep Red tint
  },
  {
    id: "2",
    title: "FREE DELIVERY",
    subtitle: "From top-rated local legends",
    code: "NO CODE REQUIRED",
    bgImage:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop",
    overlayColor: "rgba(0, 35, 2, 0.4)", // Deep Green tint
  },
  {
    id: "3",
    title: "WEEKEND TREAT",
    subtitle: "Get a free dessert on orders above ₹499",
    code: "USE CODE: SWEET",
    bgImage:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&auto=format&fit=crop",
    overlayColor: "rgba(13, 9, 90, 0.4)", // Deep Orange tint
  },
];

const HomeScreen = () => {
  const [searchInput, setSearchInput] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  const filteredRestaurants = restaurantsData.filter((restaurant) => {
    const formattedQuery = searchInput.toLowerCase().trim();

    // Match by Restaurant Name
    const matchesName = restaurant.resName
      .toLowerCase()
      .includes(formattedQuery);

    // Match by Dish Name inside their menu items array
    const matchesDish = restaurant.resItems.some((item) =>
      item.itemName.toLowerCase().includes(formattedQuery),
    );

    return matchesName || matchesDish;
  });

  return (
    <SafeAreaView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}>
      <StatusBar barStyle={"dark-content"} />
      <View style={search.container}>
        <View style={search.searchInputWrapper}>
          <Feather
            name="search"
            size={20}
            color="#9CA3AF"
            style={search.icon}
          />

          <TextInput
            placeholder="Search for restaurants..."
            placeholderTextColor="#9CA3AF"
            style={search.searchInput}
            value={searchInput}
            onChangeText={setSearchInput}
          />

          <Feather name="x" size={20} color="#9CA3AF" style={search.icon} />
        </View>
      </View>

      <FlatList
        data={filteredRestaurants}
        keyExtractor={(item) => item.resId.toString()}
        renderItem={({ item }) => <RestaurantCard item={item} />}
        ListHeaderComponent={
          <View style={styles.mainContainer}>
            <PagerView
              style={styles.pagerView}
              initialPage={0}
              onPageSelected={(e) => setCurrentPage(e.nativeEvent.position)}
            >
              {OFFERS.map((offer) => (
                <View key={offer.id} style={styles.page}>
                  <ImageBackground
                    source={{ uri: offer.bgImage }}
                    style={styles.backgroundImage}
                    imageStyle={{ borderRadius: 12 }}
                  >
                    {/* Colored tint layer for text readability */}
                    <View
                      style={[
                        styles.overlay,
                        { backgroundColor: offer.overlayColor },
                      ]}
                    >
                      <View>
                        <Text style={styles.titleText}>{offer.title}</Text>
                        <Text style={styles.subtitleText}>
                          {offer.subtitle}
                        </Text>
                      </View>
                      <View style={styles.codeContainer}>
                        <Text style={styles.codeText}>{offer.code}</Text>
                      </View>
                    </View>
                  </ImageBackground>
                </View>
              ))}
            </PagerView>

            {/* Active Dot Indicators */}
            <View style={styles.indicatorContainer}>
              {OFFERS.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.dot,
                    currentPage === index
                      ? styles.activeDot
                      : styles.inactiveDot,
                  ]}
                />
              ))}
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default HomeScreen;

const search = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  searchInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6", 
    borderRadius: 25, 
    paddingHorizontal: 15,
    height: 50,
    borderWidth: 1,
    borderColor: "#bfbfbe", // Subtle border
  },
  icon: {
    marginHorizontal: 5,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
    paddingVertical: 10,
  },
});
const styles = StyleSheet.create({
  mainContainer: {
    marginVertical: 16,
    alignItems: "center",
  },
  pagerView: {
    width: width - 32,
    height: 160,
  },
  page: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    overflow: "hidden",
  },
  backgroundImage: {
    width: "100%",
    height: "100%",
    overflow: "hidden",
  },
  overlay: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
  },
  titleText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 1,
    width: "auto",
  },
  subtitleText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 4,
    opacity: 0.9,
  },
  codeContainer: {
    backgroundColor: "rgba(45, 44, 44, 0.7)",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.4)",
  },
  codeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  indicatorContainer: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  dot: {
    height: 6,
    borderRadius: 3,
    marginHorizontal: 4,
  },
  activeDot: {
    width: 18,
    backgroundColor: "#111111",
  },
  inactiveDot: {
    width: 6,
    backgroundColor: "#CCCCCC",
  },
});
