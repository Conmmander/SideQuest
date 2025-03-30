/*
 * WelcomeBack.tsx
 *
 * Welcome back message component
 *
 */

import React from "react";
import { Text, View, StyleSheet, Image, ColorSchemeName } from "react-native";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useSession } from "@/context/SessionContext";

const createStyles = (colorScheme: ColorSchemeName) =>
	StyleSheet.create({
		container: {
			flexDirection: "row",
			alignItems: "center",
			gap: 10,
		},
		greeting: {
			fontSize: 24,
			color: Colors[colorScheme ?? "light"].foreground.primary,
		},
		name: {
			color: Colors[colorScheme ?? "light"].accent,
			fontSize: 24,
			fontWeight: "bold",
		},
	});

export function Welcome() {
	const { session } = useSession();
	const colorScheme = useColorScheme();

	// TODO: Modify function to grab name from database
	const getName = () => {
		return session?.user.user_metadata.full_name + "!";
	};

	// This function gets the time and displays different greetings
	const getGreeting = () => {
		const hour = new Date().getHours();
		if (hour < 12) {
			return "Good Morning,";
		} else if (hour >= 12 && hour < 18) {
			return "Good Afternoon,";
		} else {
			return "Good Evening,";
		}
	};

	return (
		<View style={createStyles(colorScheme).container}>
			<Image
				source={{
					uri: session?.user.user_metadata.picture,
				}}
				style={{
					width: 50,
					height: 50,
					borderRadius: 25,
					marginRight: 10,
				}}
			/>
			<View>
				<Text style={createStyles(colorScheme).greeting}>{getGreeting()}</Text>
				<Text style={createStyles(colorScheme).name}>{getName()}</Text>
			</View>
		</View>
	);
}
