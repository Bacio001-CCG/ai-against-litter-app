import { Tabs } from "expo-router";
import * as React from "react";
import { Ionicons } from "@expo/vector-icons";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

export default function RootLayout() {
    return (
        <Tabs
            initialRouteName="stats"
            screenOptions={{
                tabBarActiveTintColor: "#6acb00",
                tabBarStyle: {
                    backgroundColor: "#fff",
                    borderTopWidth: 1,
                    borderTopColor: "#e0e0e0",
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    href: null,
                }}
            />
            <Tabs.Screen
                name="stats"
                options={{
                    title: "Stats",
                    tabBarLabel: "Stats",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="stats-chart"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="calendar"
                options={{
                    title: "Calendar",
                    tabBarLabel: "Calendar",
                    tabBarIcon: ({ color, size }) => (
                        <Feather name="calendar" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="picker"
                options={{
                    title: "Picker",
                    tabBarLabel: "Picker",
                    tabBarIcon: ({ color, size }) => (
                        <Feather name="camera" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="images"
                options={{
                    title: "Images",
                    tabBarLabel: "Images",
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome6 name="images" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title: "Settings",
                    tabBarLabel: "Settings",
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome5 name="cog" size={size} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}
