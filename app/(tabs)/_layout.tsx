import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";

export const unstable_settings = {
	// Ensure any route can link back to `/`
	initialRouteName: "/(tabs)",
};

export default function TabLayout() {
	const colorScheme = useColorScheme();

	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: Colors[colorScheme ?? "light"].accent,
				headerShown: true,
				tabBarButton: HapticTab,
				tabBarBackground: TabBarBackground,
				tabBarStyle: {
					backgroundColor: Colors[colorScheme ?? "light"].background.primary,
					paddingTop: Platform.OS === "ios" ? 5 : 0,
					borderColor: Colors[colorScheme ?? "light"].background.secondary,
				},
			}}>
			<Tabs.Screen
				name="index"
				options={{
					title: "Home",
					tabBarIcon: ({ color }) => (
						<IconSymbol
							size={28}
							name="house.fill"
							color={color}
							weight="bold"
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="profile"
				options={{
					title: "Profile",
					tabBarIcon: ({ color }) => (
						<IconSymbol
							size={28}
							name="person.fill"
							color={color}
							weight="bold"
						/>
					),
				}}
			/>
		</Tabs>
	);
}
