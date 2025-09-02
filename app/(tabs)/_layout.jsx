import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import { Platform } from "react-native";
import SCREENS from "../../constants/screensConfig";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "red", // Active tab color
        tabBarInactiveTintColor: "gray", // Inactive tab color
        tabBarStyle: Platform.select({
          ios: {
            position: "absolute" // nice floating look
          },
          default: {
            backgroundColor: "white" // solid background on Android
          }
        })
      }}
    >
      <Tabs.Screen
        name={SCREENS?.TAB_HOME?.NAME}
        options={{
          title: SCREENS.TAB_HOME.TITLE,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="home" color={color} size={size} />
          )
        }}
      />
      <Tabs.Screen
        name={SCREENS?.TAB_EXPLORE?.NAME}
        options={{
          title: SCREENS.TAB_EXPLORE.TITLE,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="search" color={color} size={size} />
          )
        }}
      />
      <Tabs.Screen
        name={SCREENS?.TAB_PROFILE?.NAME}
        options={{
          title: SCREENS.TAB_PROFILE.TITLE,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user" color={color} size={size} />
          )
        }}
      />
      <Tabs.Screen
        name={SCREENS?.TAB_SETTINGS?.NAME}
        options={{
          title: SCREENS.TAB_SETTINGS.TITLE,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="cog" color={color} size={size} />
          )
        }}
      />
    </Tabs>
  );
}
