import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  TouchableOpacity,
  Animated,
} from "react-native";
import React, { useState, useRef, useEffect } from "react";
import restaurantsData from "../../restaurantsData/restaurantsData";
import { useRoute, useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";

const RestaurantDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { restaurantId } = route.params;

  const selectedRestaurant = restaurantsData.find(
    (res) => res.resId === restaurantId,
  );

  const [cart, setCart] = useState({});

  const slideAnim = useRef(new Animated.Value(100)).current;

  const totalItemsCount = Object.values(cart).reduce(
    (sum, qty) => sum + qty,
    0,
  );
  const totalPrice =
    selectedRestaurant?.resItems.reduce((sum, item) => {
      const qty = cart[item.itemId] || 0;
      return sum + qty * item.itemPrice;
    }, 0) || 0;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: totalItemsCount > 0 ? 0 : 100,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [totalItemsCount]);

  if (!selectedRestaurant) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <Text style={styles.errorText}>Restaurant details not found.</Text>
      </SafeAreaView>
    );
  }
  const addItem = (itemId) => {
    setCart((prevCart) => ({
      ...prevCart,
      [itemId]: (prevCart[itemId] || 0) + 1,
    }));
  };

  const removeItem = (itemId) => {
    setCart((prevCart) => {
      const updatedCart = { ...prevCart };
      if (updatedCart[itemId] > 1) {
        updatedCart[itemId] -= 1;
      } else {
        delete updatedCart[itemId];
      }
      return updatedCart;
    });
  };

  const renderHeader = () => (
    <View>
      <View style={styles.navigationOverlayRow}>
        <TouchableOpacity
          style={styles.backCircleButton}
          onPress={() => navigation.goBack()}
        >
          <AntDesign name="arrow-left" size={20} color="black" />
        </TouchableOpacity>
      </View>

      <Image
        source={{ uri: selectedRestaurant.resImage }}
        style={styles.heroBannerImage}
      />

      <View style={styles.profileMetaBlock}>
        <Text style={styles.restaurantTitleText}>
          {selectedRestaurant.resName}
        </Text>
        <View style={styles.ratingRow}>
          <AntDesign name="star" size={16} color="#fd832f" />
          <Text style={styles.ratingValueText}>
            {selectedRestaurant.resRating}
          </Text>
          <Text style={styles.dotDivider}>•</Text>
          <Text style={styles.menuCountText}>
            {selectedRestaurant.resItems.length} items available
          </Text>
        </View>
      </View>

      <View style={styles.sectionDivider} />
      <Text style={styles.menuSectionHeading}>Menu Items</Text>
    </View>
  );

  const renderMenuItem = ({ item }) => {
    const itemQuantity = cart[item.itemId] || 0;

    return (
      <SafeAreaView style={styles.foodItemCardContainer}>
        <View style={styles.foodInfoColumn}>
          <Text style={styles.foodTitleText}>{item.itemName}</Text>
          <Text style={styles.foodCategoryTagText}>{item.itemCategory}</Text>
          <View style={styles.foodRatingRow}>
            <AntDesign name="star" size={12} color="#fd832f" />
            <Text style={styles.foodRatingText}>{item.itemRating}</Text>
          </View>
          <Text style={styles.foodPriceText}>₹{item.itemPrice}</Text>
        </View>

        <View style={styles.imageActionStack}>
          <Image
            source={{ uri: item.itemImage }}
            style={styles.foodThumbnailImage}
          />

          {itemQuantity === 0 ? (
            <TouchableOpacity
              style={styles.addToCartButton}
              activeOpacity={0.8}
              onPress={() => addItem(item.itemId)}
            >
              <Text style={styles.addToCartButtonText}>ADD</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.quantityCounterContainer}>
              <TouchableOpacity
                onPress={() => removeItem(item.itemId)}
                style={styles.counterStepButton}
              >
                <AntDesign name="minus" size={14} color="#FF6F2E" />
              </TouchableOpacity>

              <Text style={styles.counterValueText}>{itemQuantity}</Text>

              <TouchableOpacity
                onPress={() => addItem(item.itemId)}
                style={styles.counterStepButton}
              >
                <AntDesign name="plus" size={14} color="#FF6F2E" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  };

  return (
    <SafeAreaView
      style={styles.screenMainViewport}
      edges={["bottom", "left", "right"]}
    >
      <StatusBar barStyle={"dark-content"} />

      <FlatList
        data={selectedRestaurant.resItems}
        keyExtractor={(item) => item.itemId.toString()}
        renderItem={renderMenuItem}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.mainScrollablePadding}
        showsVerticalScrollIndicator={false}
      />

      <Animated.View
        style={[
          styles.floatingBottomBar,
          {
            transform: [
              {
                translateY: slideAnim.interpolate({
                  inputRange: [0, 100],
                  outputRange: [0, 120],
                }),
              },
            ],
          },
        ]}
      >
        <View style={styles.bottomBarContent}>
          <View>
            <Text style={styles.bottomBarCountText}>
              {totalItemsCount} ITEM{totalItemsCount > 1 ? "S" : ""} ADDED
            </Text>
            <Text style={styles.bottomBarPriceText}>
              ₹{totalPrice} <Text style={styles.plusTaxesText}>plus taxes</Text>
            </Text>
          </View>

          <TouchableOpacity
            style={styles.viewCartButton}
            onPress={() =>
              navigation.navigate("cart", {
                cartData: cart,
                restaurantId: restaurantId,
              })
            }
            activeOpacity={0.8}
          >
            <Text style={styles.viewCartButtonText}>View Cart</Text>
            <Feather
              name="shopping-cart"
              size={16}
              color="#FFF"
              style={{ marginLeft: 6 }}
            />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

export default RestaurantDetailScreen;

const styles = StyleSheet.create({
  screenMainViewport: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 16,
    color: "#666",
  },
  mainScrollablePadding: {
    paddingBottom: 110,
  },
  navigationOverlayRow: {
    position: "absolute",
    top: 50,
    left: 16,
    zIndex: 10,
  },
  backCircleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  heroBannerImage: {
    width: "100%",
    height: 220,
    backgroundColor: "#EEE",
  },
  profileMetaBlock: {
    padding: 16,
  },
  restaurantTitleText: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111111",
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingValueText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111111",
    marginLeft: 4,
  },
  dotDivider: {
    marginHorizontal: 8,
    color: "#888",
    fontSize: 16,
  },
  menuCountText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  sectionDivider: {
    height: 8,
    backgroundColor: "#F5F5F5",
    width: "100%",
  },
  menuSectionHeading: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111111",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
  },
  foodItemCardContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    alignItems: "center",
  },
  foodInfoColumn: {
    flex: 1,
    paddingRight: 16,
  },
  foodTitleText: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222",
    marginBottom: 4,
  },
  foodCategoryTagText: {
    fontSize: 12,
    color: "#FF6F2E",
    fontWeight: "600",
    backgroundColor: "#FFF0E8",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 6,
  },
  foodRatingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  foodRatingText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#555",
    marginLeft: 3,
  },
  foodPriceText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111111",
  },
  imageActionStack: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  foodThumbnailImage: {
    width: 110,
    height: 110,
    borderRadius: 12,
    backgroundColor: "#EEE",
  },
  addToCartButton: {
    position: "absolute",
    bottom: -10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FF6F2E",
    paddingHorizontal: 24,
    paddingVertical: 6,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  addToCartButtonText: {
    color: "#FF6F2E",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 0.5,
  },
  quantityCounterContainer: {
    position: "absolute",
    bottom: -10,
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FF6F2E",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "space-between",
    width: 90,
    height: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  counterStepButton: {
    paddingHorizontal: 10,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  counterValueText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FF6F2E",
  },
  floatingBottomBar: {
    position: "absolute",
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: "#FF6F2E",
    borderRadius: 14,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  bottomBarContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bottomBarCountText: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  bottomBarPriceText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 2,
  },
  plusTaxesText: {
    fontSize: 11,
    fontWeight: "400",
    color: "rgba(255, 255, 255, 0.7)",
  },
  viewCartButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  viewCartButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
});
