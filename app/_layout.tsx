import React from "react";

import { Stack } from "expo-router";
import { SessionProvider } from "@/context/SessionContext";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Layout() {
	return (
		<SessionProvider>
			<SafeAreaProvider>
				<Stack screenOptions={{ headerShown: false }}>
					<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
				</Stack>
			</SafeAreaProvider>
		</SessionProvider>
	);
}
