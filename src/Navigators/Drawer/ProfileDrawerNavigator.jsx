import * as React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  Linking,
  useWindowDimensions,
} from "react-native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from "@react-navigation/drawer";
import ProfileScreen from "../../screens/Main_app/HomeTabs/ProfileScreen";
import Feather from "@expo/vector-icons/Feather";
import { useUser } from "../../context/userContext";

function CustomDrawerContent(props) {
  const { userData, setUserData } = useUser();
  const userDetails =
    userData.userDetails != null
      ? userData.userDetails
      : {
          name: "user",
          email: "user@mail.com",
          phone: "12345",
        };

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.scrollContainer}
      >
        {/* Profile Header Block */}
        <View style={styles.drawerHeader}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200",
            }}
            style={styles.headerAvatar}
          />
          <View style={styles.headerMetaBlock}>
            <Text style={styles.userNameText}>{userDetails.name}</Text>
            <View style={styles.tierBadge}>
              <Feather name="award" size={12} color="#FF6F2E" />
              <Text style={styles.tierText}>Gold Member</Text>
            </View>
          </View>
        </View>

        <View style={styles.dividerLine} />

        <DrawerItemList {...props} />

        <DrawerItem
          label="Help & Support Desk"
          labelStyle={styles.customItemLabel}
          icon={() => <Feather name="help-circle" size={18} color="#FF6F2E" />}
        />

        <DrawerItem
          label="Terms & Privacy Policy"
          labelStyle={styles.customItemLabel}
          icon={() => <Feather name="file-text" size={18} color="#777" />}
        />
      </DrawerContentScrollView>

      {/* App Footprint Build Log Tag */}
      <View style={styles.drawerFooter}>
        <Text style={styles.footerVersionText}>
          App Version 1.0.4 (Production)
        </Text>
      </View>
    </View>
  );
}

const Drawer = createDrawerNavigator();

function MyDrawer() {
  const dimensions = useWindowDimensions();

  return (
    <Drawer.Navigator
      screenOptions={{
        drawerType: dimensions.width >= 768 ? "permanent" : "front",
        drawerPosition: "right",
        headerShown: false,
        drawerActiveTintColor: "#FF6F2E",
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen
        name="ProfileScreen"
        component={ProfileScreen}
        options={{
          drawerLabel: "My Account Profile",
          drawerIcon: () => <Feather name="user" size={18} color="#FF6F2E" />,
        }}
      />
    </Drawer.Navigator>
  );
}

export default function MyProfileDrawer() {
  return <MyDrawer />;
}

// 2. Add your styles directly at the bottom base of the file
const styles = StyleSheet.create({
  scrollContainer: {
    paddingTop: 0,
  },
  drawerHeader: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
  },
  headerAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#EEE",
  },
  headerMetaBlock: {
    marginLeft: 14,
    justifyContent: "center",
  },
  userNameText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    marginBottom: 4,
  },
  tierBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF0E8",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tierText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FF6F2E",
    marginLeft: 4,
  },
  dividerLine: {
    height: 1,
    backgroundColor: "#F0F0F0",
    marginBottom: 10,
  },
  customItemLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginLeft: -10,
  },
  drawerFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#F5F5F5",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
  },
  footerVersionText: {
    fontSize: 11,
    color: "#999999",
    fontWeight: "500",
    letterSpacing: 0.3,
  },
});
