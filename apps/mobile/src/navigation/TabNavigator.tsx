import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import BrowseStack from "./BrowseStack";
import ScanQrScreen from "../screens/ScanQrScreen";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../constants/colors";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarStyle: {
          backgroundColor: colors.light,
          maxHeight: 65,
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 5,
        },
      }}
    >
      <Tab.Screen
        name="BrowseTab"
        component={BrowseStack}
        options={{
          title: "Browse",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid-outline" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Scan"
        component={ScanQrScreen}
        options={{
          title: "Scan",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="qr-code-outline" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
