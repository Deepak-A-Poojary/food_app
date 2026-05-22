import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import restaurantsData from "../../restaurantsData/restaurantsData";
import Feather from "@expo/vector-icons/Feather";

const CartScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();

  const { cartData = {}, restaurantId } = route.params || {};

  const restaurant = restaurantsData.find(
    (res) => res.resId === parseInt(restaurantId),
  );

  const [localCart, setLocalCart] = useState(cartData);

  const cartItems =
    restaurant?.resItems.filter((item) => localCart[item.itemId] > 0) || [];

  const itemTotal = cartItems.reduce(
    (sum, item) => sum + item.itemPrice * localCart[item.itemId],
    0,
  );
  const gstAndRestaurantCharges = Math.round(itemTotal * 0.05);
  const deliveryPartnerFee = itemTotal > 0 ? 40 : 0;
  const grandTotal = itemTotal + gstAndRestaurantCharges + deliveryPartnerFee;

  const handleAddItem = (itemId) => {
    setLocalCart((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
  };

  const handleRemoveItem = (itemId) => {
    setLocalCart((prev) => {
      const updated = { ...prev };
      if (updated[itemId] > 1) {
        updated[itemId] -= 1;
      } else {
        delete updated[itemId];
      }
      return updated;
    });
  };

  const renderCartItem = ({ item }) => {
    const qty = localCart[item.itemId];
    return (
      <View style={styles.cartCard}>
        <Image source={{ uri: item.itemImage }} style={styles.itemImage} />
        <View style={styles.itemDetailsColumn}>
          <Text style={styles.itemNameText} numberOfLines={1}>
            {item.itemName}
          </Text>
          <Text style={styles.itemPriceText}>₹{item.itemPrice}</Text>
        </View>

        <View style={styles.quantityControllerContainer}>
          <TouchableOpacity
            onPress={() => handleRemoveItem(item.itemId)}
            style={styles.counterStepButton}
          >
            <Feather name="minus" size={12} color="#FF6F2E" />
          </TouchableOpacity>
          <Text style={styles.counterValueText}>{qty}</Text>
          <TouchableOpacity
            onPress={() => handleAddItem(item.itemId)}
            style={styles.counterStepButton}
          >
            <Feather name="plus" size={12} color="#FF6F2E" />
          </TouchableOpacity>
        </View>

        <Text style={styles.itemSubtotalText}>₹{item.itemPrice * qty}</Text>
      </View>
    );
  };

  const renderFooter = () => (
    <View style={styles.billDetailsContainer}>
      <Text style={styles.billHeading}>Bill Details</Text>

      <View style={styles.billRow}>
        <Text style={styles.billLabel}>Item Total</Text>
        <Text style={styles.billValue}>₹{itemTotal}</Text>
      </View>

      <View style={styles.billRow}>
        <Text style={styles.billLabel}>Delivery Partner Fee</Text>
        <Text style={styles.billValue}>₹{deliveryPartnerFee}</Text>
      </View>

      <View style={styles.billRow}>
        <Text style={styles.billLabel}>GST and Restaurant Charges</Text>
        <Text style={styles.billValue}>₹{gstAndRestaurantCharges}</Text>
      </View>

      <View style={styles.thickDivider} />

      <View style={styles.billRow}>
        <Text style={styles.grandTotalLabel}>To Pay</Text>
        <Text style={styles.grandTotalValue}>₹{grandTotal}</Text>
      </View>
    </View>
  );

  const handlePlaceOrder = () => {
    alert("Order Placed Successfully!");
    navigation.navigate("HomeTabs");
  };

  return (
    <SafeAreaView style={styles.viewportContainer}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-left" size={22} color="#111" />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Checkout</Text>
          {restaurant && (
            <Text style={styles.headerSubtitle}>
              From: {restaurant.resName}
            </Text>
          )}
        </View>
        <View style={{ width: 40 }} />
      </View>

      {cartItems.length > 0 ? (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.itemId.toString()}
            renderItem={renderCartItem}
            ListFooterComponent={renderFooter}
            contentContainerStyle={styles.scrollListPadding}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.checkoutActionDock}>
            <View>
              <Text style={styles.dockPriceText}>₹{grandTotal}</Text>
              <Text style={styles.dockSubtext}>Grand Total</Text>
            </View>
            <TouchableOpacity
              style={styles.paymentButton}
              activeOpacity={0.8}
              onPress={handlePlaceOrder}
            >
              <Text style={styles.paymentButtonText}>Place Order</Text>
              <Feather
                name="chevron-right"
                size={16}
                color="#FFF"
                style={{ marginLeft: 4 }}
              />
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Feather name="shopping-cart" size={64} color="#CCC" />
          <Text style={styles.emptyText}>
            Your cart is looking pretty empty!
          </Text>
          <TouchableOpacity
            style={styles.returnButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.returnButtonText}>Browse Menu</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  viewportContainer: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    marginTop: 2,
  },
  scrollListPadding: {
    padding: 16,
  },
  cartCard: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  itemImage: {
    width: 55,
    height: 55,
    borderRadius: 8,
    backgroundColor: "#EEE",
  },
  itemDetailsColumn: {
    flex: 1,
    marginLeft: 12,
    paddingRight: 8,
  },
  itemNameText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
  },
  itemPriceText: {
    fontSize: 13,
    color: "#666",
    marginTop: 4,
  },
  quantityControllerContainer: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#FF6F2E",
    borderRadius: 6,
    alignItems: "center",
    width: 75,
    height: 28,
    justifyContent: "space-between",
  },
  counterStepButton: {
    paddingHorizontal: 8,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  counterValueText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FF6F2E",
  },
  itemSubtotalText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111",
    width: 65,
    textAlign: "right",
  },
  billDetailsContainer: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  billHeading: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    marginBottom: 14,
  },
  billRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  billLabel: {
    fontSize: 14,
    color: "#666",
  },
  billValue: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  thickDivider: {
    height: 1,
    backgroundColor: "#F0F0F0",
    marginVertical: 12,
  },
  grandTotalLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
  },
  grandTotalValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FF6F2E",
  },
  checkoutActionDock: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    padding: 16,
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  dockPriceText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111",
  },
  dockSubtext: {
    fontSize: 11,
    color: "#666",
    marginTop: 2,
  },
  paymentButton: {
    flexDirection: "row",
    backgroundColor: "#FF6F2E",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  paymentButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    paddingBottom: 80,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    marginTop: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  returnButton: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#FF6F2E",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  returnButtonText: {
    color: "#FF6F2E",
    fontWeight: "700",
    fontSize: 14,
  },
});
