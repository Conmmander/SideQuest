import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";

import { GroupsProvider } from "@/components/groupContext";
import { useSession } from "@/context/SessionContext";
import { supabase } from "../../utils/supabase";

export const unstable_settings = {
	// Ensure any route can link back to `/`
	initialRouteName: "/",
};

export default function TabLayout() {
	const colorScheme = useColorScheme();
	const session = useSession().session;

	async function fetchUserProfile() {
		if (!session || !session?.user) {
			console.error("No user logged in");
			return null;
		}

		const { data, error } = await supabase
			.from("profiles")
			.select("*")
			.eq("id", session?.user.id)
			.single();

		if (error) {
			console.error("Error fetching user profile: ", error);
			return null;
		}

		return data;
	}

	fetchUserProfile().then((profile) => {
		if (!profile) {
			console.error("No profile found for user");
			return;
		}

		console.log("User profile:", profile);
	});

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
						backgroundColor: "transparent",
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
						tabBarItemStyle: {
							backgroundColor: "#D9D9D9",
							borderTopLeftRadius: 10,
							borderTopRightRadius: 10,
						},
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
						tabBarItemStyle: {
							backgroundColor: "#D9D9D9",
							borderTopLeftRadius: 10,
							borderTopRightRadius: 10,
						},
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
						tabBarItemStyle: {
							backgroundColor: "#D9D9D9",
							borderTopLeftRadius: 10,
							borderTopRightRadius: 10,
						},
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
						tabBarItemStyle: {
							backgroundColor: "#D9D9D9",
							borderTopLeftRadius: 10,
							borderTopRightRadius: 10,
						},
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
			</Tabs>
		</GroupsProvider>
	);
}
