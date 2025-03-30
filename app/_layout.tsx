import React from "react";

import { Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { SessionProvider } from "@/context/SessionContext";

export const unstable_settings = {
	// Ensure any route can link back to `/`
	initialRouteName: "/",
};

export default function StackLayout() {
	const colorScheme = useColorScheme();

	return (
		<SessionProvider>
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
			</Stack>
		</SessionProvider>
	);
}
