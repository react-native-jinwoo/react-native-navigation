import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React, { ComponentProps } from "react";
import { Mail, Meet, Settings } from "../screens/TabScreen";

const Tab = createBottomTabNavigator();

type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

interface TabIconProps {
  name: IconName;
  size: number;
  color: string;
}

const TabIcon = ({ name, size, color }: TabIconProps) => {
  return <MaterialCommunityIcons name={name} size={size} color={color} />;
};

export default function TabNavigation() {
  return (
    <Tab.Navigator
      initialRouteName="Settings"
      screenOptions={({ route }) => ({
        tabBarLabelPosition: "beside-icon",
        tabBarShowLabel: false,
        tabBarIcon: (props) => {
          let name: IconName;
          if (route.name === "Mail")
            name = props.focused ? "email" : "email-outline";
          else if (route.name === "Meet")
            name = props.focused ? "video" : "video-outline";
          else name = props.focused ? "cog" : "cog-outline";
          return TabIcon({ ...props, name });
        },
        tabBarStyle: {
          backgroundColor: "#54b7f9",
          borderTopColor: "#ffffff",
          borderTopWidth: 2,
        },
        tabBarActiveTintColor: "#ffffff",
        tabBarInactiveTintColor: "#cfcfcf",
      })}
    >
      <Tab.Screen
        name="Mail"
        component={Mail}
        options={{ tabBarLabel: "Indox" }}
      />
      <Tab.Screen name="Meet" component={Meet} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
}
