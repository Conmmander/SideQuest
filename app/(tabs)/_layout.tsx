import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";

import { GroupsProvider } from "@/components/groupContext";

export const unstable_settings = {
	// Ensure any route can link back to `/`
	initialRouteName: "/",
};

export default function TabLayout() {
	const colorScheme = useColorScheme();

	return (
		<GroupsProvider>
			<Tabs
				screenOptions={{
					tabBarActiveTintColor: "#505168",
					headerShown: false,
					tabBarButton: HapticTab,
					tabBarShowLabel: true,
					tabBarBackground: TabBarBackground,
					tabBarStyle: {
						backgroundColor: "#FFFFFF",
						paddingTop: Platform.OS === "ios" ? 5 : 0,
						borderColor: Colors[colorScheme ?? "light"].background.secondary,
						left: 0,
						right: 0,
						bottom: 0,
					},
				}}>
				<Tabs.Screen
					name="home"
					options={{
						title: "Home",
						tabBarIcon: ({ color }) => (
							<IconSymbol
								name="house.fill"
								size={30}
								color="#505168"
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
								name="trophy.fill"
								size={30}
								color="#FFD700"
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
								name="person.2.fill"
								size={30}
								color="#F44336"
								weight="bold"
							/>
						),
					}}
				/>
				<Tabs.Screen
					name="archive"
					options={{
						title: "Archive",
						tabBarIcon: ({ color }) => (
							<IconSymbol
								name="square.2.layers.3d.fill"
								size={30}
								color="#505168"
								weight="bold"
							/>
						),
					}}
				/>
				<Tabs.Screen
					name="profile"
					options={{
						title: "Profile",
						href: null,
					}}
				/>
				<Tabs.Screen
					name="newGroup"
					options={{
						title: "New Group",
						href: null,
					}}
				/>
				<Tabs.Screen
					name="page"
					options={{
						title: "Demo",
						href: null,
					}}
				/>
				<Tabs.Screen
					name="pageTemplate"
					options={{
						title: "Page Template",
						href: null,
					}}
				/>
			</Tabs>
		</GroupsProvider>
	);
}
