
import { View, Text, TextInput, StyleSheet } from "react-native";

export default function CustomInput({ 
  label, 
  value, 
  onChangeText, 
  placeholder = "",
  secureTextEntry = false 
}) {
  console.log(`📝 CustomInput rendered - Label: ${label}`);
  
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
        placeholderTextColor="#C8CFD8"
      />
    </View>
  );
}

const INPUT_BG = "#EEF2F7";

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  label: {
    color: "#555",
    fontSize: 12,
    marginLeft: 6,
    marginBottom: 6,
  },
  input: {
    backgroundColor: INPUT_BG,
    borderRadius: 22,
    paddingHorizontal: 16,
    height: 44,
    fontSize: 16,
    color: "#1F2937",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
});