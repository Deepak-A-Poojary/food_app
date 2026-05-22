import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useUser } from "../../context/userContext";

const LoginScreen = () => {
  const [optCode, setOptCode] = useState("");
  const { userData, setUserData } = useUser();

  const checkStorage = async () => {
    try {
      const newUserData = {
        userLoggedIn: false,
        userDetails: {
          name: mobileNumber,
          email: "",
          phone: mobileNumber,
        },
      };

      await AsyncStorage.setItem("userData", JSON.stringify(newUserData));
      setUserData(newUserData);
    } catch (err) {
      console.log(err);
    }
  };

  const verifyOtp = async () => {
    const updatedUserData = {
      ...userData,
      userLoggedIn: true,
    };

    await AsyncStorage.setItem("userData", JSON.stringify(updatedUserData));

    setUserData(updatedUserData);
  };

  const handleConfirmation = async () => {
    await verifyOtp();
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <StatusBar barStyle={"dark-content"} />
        <Text style={styles.title}>Hello ! We're CravIndia</Text>
        <Text style={styles.subtitle}>and who you are ?</Text>
        <TextInput
          editable={false}
          keyboardType="phone-pad"
          aria-labelledby="Mobile number"
          placeholder="Enter 12345(Demo)"
          style={styles.mobile}
          value={userData.userDetails.phone}
        />
        <View>
          <TextInput
            keyboardType="phone-pad"
            aria-labelledby="Otp Code"
            placeholder="Enter Otp as 1234"
            style={styles.mobile}
            value={optCode}
            onChangeText={setOptCode}
          />
        </View>
        <View style={submitSection.container}>
          <Text style={submitSection.confirmText}>
            By signing in, you're accepting the Terms & conditions and Privacy
            policy.
          </Text>

          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
          >
            <Pressable style={submitSection.btn} onPress={handleConfirmation}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  color: "white",
                }}
              >
                Confirmation
              </Text>
            </Pressable>
          </KeyboardAvoidingView>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    width: "80%",
    color: "#f96908",
    fontSize: 36,
    fontWeight: "bold",
    paddingTop: 30,
  },

  subtitle: {
    width: "80%",
    fontSize: 20,
    paddingTop: 30,
    fontFamily: "sans-serif-medium",
  },
  nameContainer: {
    flexDirection: "row",
    height: "fit",
    gap: 10,
    paddingTop: 10,
  },
  firstNameInput: {
    borderWidth: 1,
    borderRadius: 5,
    flex: 1,
    paddingHorizontal: 10,
  },
  lastNameInput: {
    borderWidth: 1,
    borderRadius: 5,
    flex: 1,
    paddingHorizontal: 10,
  },
  mobile: {
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginTop: 20,
  },
});

const submitSection = StyleSheet.create({
  container: {
    marginTop: "auto",
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 20,
  },
  confirmText: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#f96908",
    width: "100%",
    padding: 10,
  },
  btn: {
    marginVertical: 20,
    backgroundColor: "#fd832f",
    padding: 12,
    paddingHorizontal: 50,
    borderRadius: 50,
    height: 50,
    width: 250,
    alignItems: "center",
  },
});
