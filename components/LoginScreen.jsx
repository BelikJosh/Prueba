import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Alert
} from "react-native";
import { useState } from "react";
import CustomInput from "./components/CustomInput";
import AlertComponent from "./components/AlertComponent";
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';

export default function LoginScreen() {
  const navigation = useNavigation();

  console.log("🔄 LoginScreen component rendered");
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errors, setErrors] = useState({ username: "", password: "" });

  const validateForm = () => {
    console.log("🔍 Validating form...");
    const newErrors = { username: "", password: "" };
    let isValid = true;

    if (!username.includes('@')) {
      newErrors.username = "Username must contain @";
      isValid = false;
      console.log("❌ Username validation failed: missing @");
    }

    if (username.trim() === "") {
      newErrors.username = "Username is required";
      isValid = false;
      console.log("❌ Username validation failed: empty");
    }

    if (password.trim() === "") {
      newErrors.password = "Password is required";
      isValid = false;
      console.log("❌ Password validation failed: empty");
    }

    setErrors(newErrors);
    return isValid;
  };

  const onSignIn = () => {
    console.log("✅ Sign in pressed");
    console.log("Username:", username);
    console.log("Password:", password);
    
    if (!validateForm()) {
      console.log("❌ Form validation failed");
      AlertComponent.show("Error", "Please check the form fields");
      return;
    }

    console.log("✅ Form validation passed");
    AlertComponent.show("Alert", "User successfully logged in");
    
    setIsAuthenticated(true);
    console.log("🔒 User authenticated - button disabled");
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>[Josue David Hernández Durón]</Text>
        <Text style={styles.headerSubtitle}>
          <Text style={styles.headerBold}>React Native</Text>
          <Text>  -  User registration</Text>
        </Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.body}
      >
        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <CustomInput
              label="Username"
              value={username}
              onChangeText={(text) => {
                setUsername(text);
                clearError('username');
                console.log("Username updated:", text);
              }}
              placeholder="Enter email "
            />
            {errors.username ? (
              <Text style={styles.errorText}>{errors.username}</Text>
            ) : null}
          </View>

          <View style={styles.inputContainer}>
            <CustomInput
              label="Password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                clearError('password');
                console.log("Password updated: ****");
              }}
              placeholder="Enter password"
              secureTextEntry={true}
            />
            {errors.password ? (
              <Text style={styles.errorText}>{errors.password}</Text>
            ) : null}
          </View>

          <Pressable 
            onPress={onSignIn} 
            style={[
              styles.button,
              isAuthenticated ? styles.buttonDisabled : null
            ]}
            disabled={isAuthenticated}
          >
            <Text style={styles.buttonText}>
              {isAuthenticated ? "Signed In ✓" : "Sign in"}
            </Text>
          </Pressable>
   <View style={styles.secondaryButton}>
            <Button 
              title="Go to Greting" 
              onPress={() => navigation.navigate('Greting')}
              color="#5B9BD5"
            />
          </View>       
           </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const BLUE = "#5B9BD5";
const DARK_BLUE = "#2E5F8E";
const BG = "#FFFFFF";
const GRAY = "#9CA3AF";
const RED = "#FF3B30";

const styles = StyleSheet.create({
  safe: { 
    flex: 1, 
    backgroundColor: BG 
  },
  header: {
    backgroundColor: BLUE,
    paddingHorizontal: 22,
    paddingTop: 26,
    paddingBottom: 30,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.2,
    marginBottom: 10,
  },
  headerSubtitle: {
    color: "#E8F0FF",
    fontSize: 14,
    opacity: 0.95,
  },
  headerBold: {
    color: "#fff",
    fontWeight: "700",
  },
  body: { 
    flex: 1 
  },
  form: {
    marginTop: 22,
    paddingHorizontal: 20,
  },
  inputContainer: {
    marginBottom: 14,
  },
  errorText: {
    color: RED,
    fontSize: 12,
    marginLeft: 12,
    marginTop: 4,
  },
  button: {
    marginTop: 20,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: DARK_BLUE,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  buttonDisabled: {
    backgroundColor: GRAY,
    opacity: 0.6,
  },
  buttonText: { 
    color: "#fff", 
    fontSize: 16, 
    fontWeight: "600" 
  },
});