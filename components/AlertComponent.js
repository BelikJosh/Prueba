import { Alert } from 'react-native';

const AlertComponent = {
  show: (title = "Alert", message = "User successfully logged in") => {
    console.log("🔄 AlertComponent triggered");
    Alert.alert(title, message);
  }
};

export default AlertComponent;