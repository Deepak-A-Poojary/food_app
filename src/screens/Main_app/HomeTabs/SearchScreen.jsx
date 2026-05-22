import {
  FlatList,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
  Dimensions,
  Text,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import restaurantsData from "../../../restaurantsData/restaurantsData";
import { useState } from "react";
import RestaurantCardForSearchPage from "../../../components/RestaurantCardForSearchPage";
import Feather from "@expo/vector-icons/Feather";

const { width } = Dimensions.get("window");

// 1. Extract Unique Categories dynamically (including an "All" option)
const UNIQUE_CATEGORIES = [
  "All",
  ...new Set(
    restaurantsData.flatMap((res) =>
      res.resItems.map((item) => item.itemCategory),
    ),
  ),
].sort();

const SearchScreen = () => {
  const [searchInput, setSearchInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All"); // Track active category filter

  // 2. Multi-tier Filter Logic (Handles both the TextInput and Selected Category)
  const filteredRestaurants = restaurantsData.filter((restaurant) => {
    const formattedQuery = searchInput.toLowerCase().trim();

    // Check Text Input Match (by Restaurant Name or Dish Name)
    const matchesName = restaurant.resName
      .toLowerCase()
      .includes(formattedQuery);
    const matchesDish = restaurant.resItems.some((item) =>
      item.itemName.toLowerCase().includes(formattedQuery),
    );
    const matchesTextQuery = matchesName || matchesDish;

    // Check Category Filter Match
    const matchesCategoryFilter =
      selectedCategory === "All" ||
      restaurant.resItems.some(
        (item) => item.itemCategory === selectedCategory,
      );

    // Both conditions must be true to show up in the search results
    return matchesTextQuery && matchesCategoryFilter;
  });

  // 3. Render the dynamic single-line category container in the FlatList header
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.title}>Categories</Text>

      <FlatList
        data={UNIQUE_CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.categoriesListPadding}
        renderItem={({ item }) => {
          const isSelected = selectedCategory === item;
          return (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setSelectedCategory(item)} // Updates the filtered list instantly
              style={[
                styles.categoryBadge,
                isSelected ? styles.activeBadge : styles.inactiveBadge,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  isSelected ? styles.activeText : styles.inactiveText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}>
      <StatusBar barStyle={"dark-content"} />

      {/* Searchbar sits fixed on top */}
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

      {/* Main Results List */}
      <FlatList
        data={filteredRestaurants}
        keyExtractor={(item) => item.resId.toString()}
        renderItem={({ item }) => <RestaurantCardForSearchPage item={item} />}
        ListHeaderComponent={renderHeader} // Swapped the inline view for our beautiful sub-list
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No restaurants match your selection.
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default SearchScreen;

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
  headerContainer: {
    marginVertical: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#111",
  },
  categoriesListPadding: {
    paddingRight: 20, // prevents the last badge from hitting the screen edge cut-off
  },
  categoryBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10, // clean spacing between pills
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  activeBadge: {
    backgroundColor: "#111111",
    borderColor: "#111111",
  },
  inactiveBadge: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E0E0E0",
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
  },
  activeText: {
    color: "#FFFFFF",
  },
  inactiveText: {
    color: "#555555",
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
  },
});
