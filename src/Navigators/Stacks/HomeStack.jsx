import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RestaurantDetailScreen from "../../screens/Main_app/RestaurantDetailScreen";
import CartScreen from "../../screens/Main_app/CartScreen";
import HomeTabs from "../Tabs/HomeTabs";

const HomeStack = createNativeStackNavigator({
  screens: {
    HomeTabs: HomeTabs,
    RestaurantDetail: RestaurantDetailScreen,
    cart: CartScreen,
  },

  screenOptions: {
    headerShown: false,
  },
});

const HomeNavigation = createStaticNavigation(HomeStack);

export default HomeNavigation;
