import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Feather from "@expo/vector-icons/Feather";
import { useNavigation } from "@react-navigation/native";
import { useUser } from "../../../context/userContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ProfileScreen = () => {
  const navigation = useNavigation();
  const { userData, setUserData } = useUser();
  const userDetails =
    userData.userDetails != null
      ? userData.userDetails
      : {
          name: "user",
          email: "user@mail.com",
          phone: "12345",
        };

  console.log(userDetails.name);

  const verifyLogout = async () => {
    const updatedUserData = {
      ...userData,
      userLoggedIn: false,
    };

    await AsyncStorage.setItem("userData", JSON.stringify(updatedUserData));

    setUserData(updatedUserData);
  };

  const handleLogout = async () => {
    alert("Logging out...");
    await verifyLogout();
  };
  // Reusable custom menu list item component to keep code dry
  const MenuItem = ({ icon, title, subtitle, onPress, isDanger = false }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={[styles.iconContainer, isDanger && styles.dangerIconContainer]}
      >
        <Feather
          name={icon}
          size={20}
          color={isDanger ? "#D32F2F" : "#FF6F2E"}
        />
      </View>
      <View style={styles.menuTextColumn}>
        <Text style={[styles.menuItemTitle, isDanger && styles.dangerText]}>
          {title}
        </Text>
        {subtitle && <Text style={styles.menuItemSubtitle}>{subtitle}</Text>}
      </View>
      <Feather name="chevron-right" size={18} color="#CCCCCC" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={styles.viewportContainer}
      edges={["top", "left", "right"]}
    >
      <StatusBar barStyle="dark-content" />

      {/* Header bar row */}
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Account</Text>
        <TouchableOpacity
          onPress={() => navigation.openDrawer()}
          style={styles.drawerButton}
        >
          <Feather name="menu" size={22} color="#111" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollPadding}
      >
        <View style={styles.profileCard}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200",
            }}
            style={styles.avatarImage}
          />
          <View style={styles.userInfoColumn}>
            <Text style={styles.userNameText}>{userDetails.name}</Text>
            <Text style={styles.userMetaText}>{userDetails.email}</Text>
            <Text style={styles.userMetaText}>+91 {userDetails.phone}</Text>
          </View>
          <TouchableOpacity style={styles.editProfileCircle}>
            <Feather name="edit-2" size={14} color="#FFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statCountNumber}>42</Text>
            <Text style={styles.statLabelText}>Orders</Text>
          </View>
          <View style={styles.statDividerLine} />
          <View style={styles.statBox}>
            <Text style={styles.statCountNumber}>12</Text>
            <Text style={styles.statLabelText}>Reviews</Text>
          </View>
          <View style={styles.statDividerLine} />
          <View style={styles.statBox}>
            <Text style={styles.statCountNumber}>₹1,250</Text>
            <Text style={styles.statLabelText}>Saved</Text>
          </View>
        </View>

        <View style={styles.menuSectionWrapper}>
          <Text style={styles.sectionHeading}>My Settings</Text>

          <MenuItem
            icon="shopping-bag"
            title="Order History"
            subtitle="Manage past receipts & reorder items"
            onPress={() => navigation.navigate("Orders")}
          />
          <MenuItem
            icon="map-pin"
            title="Manage Addresses"
            subtitle="Save home, work or office delivery locations"
          />
          <MenuItem
            icon="credit-card"
            title="Payment Methods"
            subtitle="Saved cards, UPI profiles and wallets"
          />
          <MenuItem
            icon="bell"
            title="Notification Options"
            subtitle="Configure text message & push warnings alerts"
          />
        </View>

        <View style={[styles.menuSectionWrapper, { marginTop: 10 }]}>
          <Text style={styles.sectionHeading}>Support & More</Text>
          <MenuItem
            icon="help-circle"
            title="Help & Support Center"
            subtitle="FAQ, live chats and transaction ticket logs"
          />
          <MenuItem
            icon="log-out"
            title="Log Out"
            isDanger={true}
            onPress={handleLogout}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  viewportContainer: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  headerBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111",
  },
  drawerButton: {
    padding: 6,
  },
  scrollPadding: {
    padding: 16,
    paddingBottom: 40,
  },
  profileCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  avatarImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#EEE",
  },
  userInfoColumn: {
    flex: 1,
    marginLeft: 16,
  },
  userNameText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111111",
    marginBottom: 4,
  },
  userMetaText: {
    fontSize: 13,
    color: "#666666",
    marginTop: 2,
  },
  editProfileCircle: {
    position: "absolute",
    right: 16,
    top: 16,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FF6F2E",
    justifyContent: "center",
    alignItems: "center",
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 14,
    marginTop: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
  },
  statCountNumber: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111",
  },
  statLabelText: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
    fontWeight: "500",
  },
  statDividerLine: {
    width: 1,
    height: 24,
    backgroundColor: "#EBEBEB",
  },
  menuSectionWrapper: {
    marginTop: 24,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: "700",
    color: "#888",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 10,
    marginLeft: 4,
  },
  menuItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: "#FFF0E8",
    justifyContent: "center",
    alignItems: "center",
  },
  dangerIconContainer: {
    backgroundColor: "#FFEBEE",
  },
  menuTextColumn: {
    flex: 1,
    marginLeft: 14,
    paddingRight: 8,
  },
  menuItemTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
  },
  dangerText: {
    color: "#D32F2F",
  },
  menuItemSubtitle: {
    fontSize: 12,
    color: "#777",
    marginTop: 3,
  },
});
