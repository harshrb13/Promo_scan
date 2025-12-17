import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BrowseScreen from "../screens/BrowseScreen";
import ContentDetailScreen from "../screens/ContentDetailScreen";
import { colors } from "../constants/colors";

const Stack = createNativeStackNavigator();

export default function BrowseStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Browse"
        component={BrowseScreen}
        options={{ title: "Browse Content",
          headerStyle: { backgroundColor: colors.primary},
          headerTintColor: colors.background,
          headerTitleStyle: { fontWeight: 'bold' },
          headerShown:false
        }}
      />
      <Stack.Screen
        name="ContentDetail"
        component={ContentDetailScreen}
        options={{ title: "Content" }}
      />
    </Stack.Navigator>
  );
}
