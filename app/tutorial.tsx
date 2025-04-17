import React from "react";
import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";
import { useGlobalStyles } from "@/components/GlobalStyles";

export default function Tutorial() {
	const router = useRouter();
	const GlobalStyles = useGlobalStyles();

	return (
		<View style={GlobalStyles.container}>
			<Text style={GlobalStyles.bodyText}>
				Welcome to SideQuest! On the home page, you can find daily quests to
				complete.
			</Text>
			<Button
				title="Continue"
				onPress={() => {
					router.replace("/(tabs)/home");
				}}
			/>
		</View>
	);
}
