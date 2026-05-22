import * as React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import HomeScreen from "../../screens/Main_app/HomeTabs/HomeScreen";
import OrderScreen from "../../screens/Main_app/HomeTabs/OrderScreen";
import SearchScreen from "../../screens/Main_app/HomeTabs/SearchScreen";
import MyProfileDrawer from "../Drawer/ProfileDrawerNavigator";

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#fd832f",
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = "home";
          } else if (route.name === "Search") {
            iconName = "search";
          } else if (route.name === "Orders") {
            iconName = "shopping-bag";
          } else if (route.name === "Profile") {
            iconName = "user";
          }

          return <FontAwesome5 name={iconName} size={18} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Orders" component={OrderScreen} />
      <Tab.Screen name="Profile" component={MyProfileDrawer} />
    </Tab.Navigator>
  );
}

export default function HomeTabs() {
  return <MyTabs />;
}
