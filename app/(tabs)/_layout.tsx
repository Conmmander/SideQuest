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
				tabBarActiveTintColor: "#505168",
				headerShown: false,
				tabBarButton: HapticTab,
				tabBarBackground: TabBarBackground,
				tabBarStyle: {
					backgroundColor: "#D9D9D9",
					paddingTop: Platform.OS === "ios" ? 5 : 0,
					borderColor: Colors[colorScheme ?? "light"].background.secondary,
					position: "absolute",
					left: 0,
					right: 0,
					bottom: 0,
					borderTopLeftRadius: 20,
					borderTopRightRadius: 20,
				},
			}}>
			<Tabs.Screen
				name="archive"
				options={{
					title: "Archive",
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
				name="leaderboard"
				options={{
					title: "Leaderboard",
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
			<Tabs.Screen
				name="groups"
				options={{
					title: "Groups",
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
