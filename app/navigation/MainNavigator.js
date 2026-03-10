import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AppNavigator from "./AppNavigator";
import AuthNavigator from "./AuthNavigator";

const Stack = createNativeStackNavigator();

// top level navigator that switches between AppNavigator and AuthNavigator based
// on authentication of user
const MainNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Auth"
      component={AuthNavigator}
      options={{ headerShown: false }}
    />

    <Stack.Screen
      name="App"
      component={AppNavigator}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

export default MainNavigator;
