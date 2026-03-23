import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import Home from "../screens/Home";
import Item from "../screens/Item";
import List from "../screens/List";

const Stack = createStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        cardStyle: { backgroundColor: "#ffffff" },
        headerStyle: {
          height: 110,
          backgroundColor: "#95a5a6",
          borderBottomWidth: 5,
          borderBottomColor: "#34495e",
        },
        headerTitleStyle: { color: "#ffffff", fontSize: 24 },
        headerTitleAlign: "center",
        headerTitle: ({ style }) => {
          return <MaterialCommunityIcons name="react" style={style as any} />;
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={Home}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="List"
        component={List}
        options={{
          headerTitle: "List Screen",
          headerBackButtonDisplayMode: "default",
          headerBackTitle: "Prev",
          headerTitleStyle: { fontSize: 24 },
          headerTintColor: "#e74c3c",
        }}
      />
      <Stack.Screen name="Detail" component={Item} />
    </Stack.Navigator>
  );
}
