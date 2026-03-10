import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SearchScreen from "../screens/SearchScreen";
import EventDetailsScreen from "../screens/EventDetailsScreen";
import SavedScreen from "../screens/SavedScreen";

const ResultsStack = createNativeStackNavigator();

const ResultsNavigator = () => (
  <ResultsStack.Navigator>
    <ResultsStack.Screen
      name="SearchResults"
      component={SearchScreen}
      options={{ headerShown: false }}
    />
    <ResultsStack.Screen
      name="EventDetails"
      component={EventDetailsScreen}
      options={{ headerShown: false }}
    />
    <ResultsStack.Screen
      name="SavedEvents"
      component={SavedScreen}
      options={{ headerShown: false }}
    />
  </ResultsStack.Navigator>
);

export default ResultsNavigator;
