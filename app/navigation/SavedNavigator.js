import { createNativeStackNavigator } from "@react-navigation/native-stack";
import EventDetailsScreen from "../screens/EventDetailsScreen";
import SavedScreen from "../screens/SavedScreen";

const SavedStack = createNativeStackNavigator();

const SavedNavigator = () => (
  <SavedStack.Navigator>
    <SavedStack.Screen
      name="SavedEvents"
      component={SavedScreen}
      options={{ headerShown: false }}
    />
    <SavedStack.Screen
      name="SavedEventDetails"
      component={EventDetailsScreen}
      options={{ headerShown: false }}
    />
  </SavedStack.Navigator>
);

export default SavedNavigator;
