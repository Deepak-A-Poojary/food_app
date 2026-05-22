import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Square, SquareCheck } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useUser } from "../../context/userContext";

const LoginScreen = () => {
  const [checked, setChecked] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");

  const navigation = useNavigation();
  const { setUserData } = useUser();

  const checkStorage = async () => {
    try {
      const combinedName = `${firstName.trim()} ${lastName.trim()}`;

      const newUserData = {
        userLoggedIn: false, // Remains false until OTP screen sets it to true
        userDetails: {
          name: combinedName,
          email: email.trim(),
          phone: mobileNumber.trim(),
        },
      };

      await AsyncStorage.setItem("userData", JSON.stringify(newUserData));
      setUserData(newUserData);
      console.log("Saved User Data Object:", newUserData);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async () => {
    if (!firstName.trim() || !lastName.trim()) {
      alert("Please enter your full name");
      return;
    }

    if (!mobileNumber.trim()) {
      alert("Please enter mobile number");
      return;
    }

    // Basic email pattern verification check
    const emailRegex = /\S+@\S+\.\S+/;
    if (email.trim() && !emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    if (!checked) {
      alert("Please select terms and conditions");
      return;
    }

    await checkStorage();
    navigation.navigate("OtpScreen");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFF" }}>
      <StatusBar barStyle={"dark-content"} />

      {/* Wrapped in KeyboardAvoidingView to prevent inputs from drowning beneath the digital keys layer */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollViewport}
        >
          <View style={styles.topHeaderBlock}>
            <Text style={styles.title}>Hello ! We're CravIndia</Text>
            <Text style={styles.subtitle}>and who you are ?</Text>
          </View>

          {/* Form Input Section Options Elements */}
          <View style={styles.formContainer}>
            {/* First & Last Name horizontal layout grid blocks */}
            <View style={styles.nameRow}>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>First Name</Text>
                <TextInput
                  placeholder="John"
                  style={styles.textInputStyle}
                  value={firstName}
                  onChangeText={setFirstName}
                />
              </View>

              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>Last Name</Text>
                <TextInput
                  placeholder="Doe"
                  style={styles.textInputStyle}
                  value={lastName}
                  onChangeText={setLastName}
                />
              </View>
            </View>

            {/* Mobile number input field element */}
            <View style={styles.singleFieldWrapper}>
              <Text style={styles.inputLabel}>Mobile Number</Text>
              <TextInput
                keyboardType="phone-pad"
                placeholder="Enter mobile number"
                style={styles.textInputStyle}
                value={mobileNumber}
                onChangeText={setMobileNumber}
              />
            </View>

            {/* Email Address option input field element */}
            <View style={styles.singleFieldWrapper}>
              <Text style={styles.inputLabel}>Email Address (Optional)</Text>
              <TextInput
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="name@example.com"
                style={styles.textInputStyle}
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* Social Authentication dividers section */}
            <View style={styles.socialDividerContainer}>
              <View style={styles.horizontalLineRule} />
              <View style={styles.socialIconsRow}>
                <TouchableOpacity
                  style={styles.socialCircleIcon}
                  activeOpacity={0.7}
                >
                  <FontAwesome name="google" size={24} color="#f96908" />
                </TouchableOpacity>
                <View style={styles.socialVerticalDivider} />
                <TouchableOpacity
                  style={styles.socialCircleIcon}
                  activeOpacity={0.7}
                >
                  <FontAwesome5
                    name="facebook-square"
                    size={24}
                    color="#f96908"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Bottom Call-To-Action terms segment buttons layout area */}
          <View style={submitSection.container}>
            <Pressable
              onPress={() => setChecked(!checked)}
              style={submitSection.checkIcon}
            >
              {checked ? (
                <SquareCheck size={20} color="green" strokeWidth={3} />
              ) : (
                <Square size={20} color="black" strokeWidth={3} />
              )}
              <Text style={submitSection.termsTextText}>
                I have read and accepted the Terms & conditions and Privacy
                policy.
              </Text>
            </Pressable>

            <Pressable style={submitSection.btn} onPress={handleSubmit}>
              <Text style={submitSection.btnTextText}>Continue</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  scrollViewport: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "space-between",
  },
  topHeaderBlock: {
    marginBottom: 20,
  },
  title: {
    color: "#f96908",
    fontSize: 34,
    fontWeight: "bold",
    paddingTop: 10,
  },
  subtitle: {
    fontSize: 18,
    color: "#444",
    marginTop: 8,
    fontWeight: "500",
  },
  formContainer: {
    flex: 1,
    marginTop: 10,
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 16,
  },
  inputWrapper: {
    flex: 1,
  },
  singleFieldWrapper: {
    width: "100%",
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
    marginBottom: 6,
    marginLeft: 2,
  },
  textInputStyle: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    backgroundColor: "#FAFAFA",
    color: "#222",
  },
  socialDividerContainer: {
    marginTop: 24,
    alignItems: "center",
  },
  horizontalLineRule: {
    width: "100%",
    borderWidth: 0.5,
    borderColor: "#EBEBEB",
    marginBottom: 20,
  },
  socialIconsRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
    borderRadius: 30,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  socialCircleIcon: {
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  socialVerticalDivider: {
    width: 1,
    height: 20,
    backgroundColor: "#DDD",
    marginHorizontal: 12,
  },
});

const submitSection = StyleSheet.create({
  container: {
    marginTop: 30,
    alignItems: "center",
    width: "100%",
  },
  checkIcon: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#F0F0F0",
    backgroundColor: "#FAFAFA",
    width: "100%",
    padding: 14,
  },
  termsTextText: {
    flex: 1,
    fontSize: 12,
    color: "#555",
    lineHeight: 16,
  },
  btn: {
    marginVertical: 20,
    backgroundColor: "#fd832f",
    borderRadius: 25,
    height: 52,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FF6F2E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  btnTextText: {
    fontSize: 16,
    fontWeight: "700",
    color: "white",
    letterSpacing: 0.5,
  },
});
