import React, { useState, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import orderHistoryData from "../../../restaurantsData/orderHistory";

const { width } = Dimensions.get("window");
const CONTAINER_PADDING = 16;
const TAB_CONTAINER_INTERNAL_PADDING = 4;
const TAB_BAR_WIDTH = width - CONTAINER_PADDING * 2;
const SLIDING_PILL_WIDTH =
  (TAB_BAR_WIDTH - TAB_CONTAINER_INTERNAL_PADDING * 2) / 2;

const OrderScreen = () => {
  const [activeTab, setActiveTab] = useState("History");
  const MOCK_ORDERS = orderHistoryData;

  const slideAnimation = useRef(new Animated.Value(SLIDING_PILL_WIDTH)).current;

  const handleTabSwitch = (tabName) => {
    setActiveTab(tabName);

    Animated.timing(slideAnimation, {
      toValue: tabName === "Upcoming" ? 0 : SLIDING_PILL_WIDTH,
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  const filteredOrders = MOCK_ORDERS.filter(
    (order) => order.type === activeTab,
  );

  const renderOrderCard = ({ item }) => (
    <View style={styles.cardContainer}>
      <View style={styles.cardMainRow}>
        <Image source={{ uri: item.image }} style={styles.restaurantImage} />
        <View style={styles.infoBlock}>
          <Text
            style={[
              styles.statusText,
              item.type === "Upcoming" && { color: "#FF6F2E" },
            ]}
          >
            Order {item.status}
          </Text>
          <Text style={styles.restaurantNameText}>{item.restaurantName}</Text>
          <Text style={styles.detailsText}>
            {item.itemsCount} items • {item.time}
          </Text>
          <Text style={styles.priceText}>Total Price: ₹{item.price}</Text>
        </View>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.reorderButton} activeOpacity={0.7}>
          <Text style={styles.reorderButtonText}>
            {item.type === "History" ? "Reorder" : "Track Order"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.moreButton} activeOpacity={0.7}>
          <FontAwesome5 name="ellipsis-v" size={16} color="#666" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.screenContainer}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.iconCircleButton}>
          <FontAwesome5 name="arrow-left" size={18} color="#111" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Orders</Text>
        <TouchableOpacity style={styles.iconCircleButton}>
          <FontAwesome5 name="bell" size={18} color="#111" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
        <Animated.View
          style={[
            styles.animatedPill,
            {
              transform: [{ translateX: slideAnimation }],
            },
          ]}
        />

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => handleTabSwitch("Upcoming")}
          activeOpacity={1}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "Upcoming" && styles.activeTabText,
            ]}
          >
            Upcoming
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => handleTabSwitch("History")}
          activeOpacity={1}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "History" && styles.activeTabText,
            ]}
          >
            History
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrderCard}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No {activeTab.toLowerCase()} orders found.
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default OrderScreen;

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: "#FCFCFC",
    paddingHorizontal: CONTAINER_PADDING,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 12,
  },
  iconCircleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111",
  },
  tabContainer: {
    position: "relative",
    flexDirection: "row",
    backgroundColor: "#F0F0F0",
    borderRadius: 25,
    padding: TAB_CONTAINER_INTERNAL_PADDING,
    marginVertical: 14,
    width: TAB_BAR_WIDTH,
  },
  animatedPill: {
    position: "absolute",
    top: TAB_CONTAINER_INTERNAL_PADDING,
    left: TAB_CONTAINER_INTERNAL_PADDING,
    width: SLIDING_PILL_WIDTH,
    height: "100%",
    backgroundColor: "#FF6F2E", // Orange indicator pill
    borderRadius: 22,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 22,
    zIndex: 2, // Lifts text above the animated container color strip
  },
  tabText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#888",
  },
  activeTabText: {
    color: "#FFFFFF",
  },
  listContainer: {
    paddingBottom: 24,
  },
  cardContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardMainRow: {
    flexDirection: "row",
    marginBottom: 14,
  },
  restaurantImage: {
    width: 75,
    height: 75,
    borderRadius: 12,
    backgroundColor: "#EEE",
  },
  infoBlock: {
    flex: 1,
    marginLeft: 14,
    justifyContent: "center",
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2E7D32", // Green for delivered items
    marginBottom: 2,
  },
  restaurantNameText: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111",
    marginBottom: 4,
  },
  detailsText: {
    fontSize: 13,
    color: "#777",
    marginBottom: 4,
  },
  priceText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  reorderButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    marginRight: 10,
  },
  reorderButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  moreButton: {
    width: 42,
    height: 42,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 60,
  },
  emptyText: {
    fontSize: 15,
    color: "#888",
  },
});
