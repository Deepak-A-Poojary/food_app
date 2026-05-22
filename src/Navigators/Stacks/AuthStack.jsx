import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OnBoardScreen from "../../screens/Auth/onBoardScreen";
import LoginScreen from "../../screens/Auth/LoginScreen";
import OtpScreen from "../../screens/Auth/OtpScreen";

const AuthStack = createNativeStackNavigator({
  screens: {
    onboard: OnBoardScreen,
    LoginScreen: LoginScreen,
    OtpScreen: OtpScreen,
  },

  screenOptions: {
    headerShown: false,
  },
});

const AuthNavigation = createStaticNavigation(AuthStack);

export default AuthNavigation;
