import React from "react";

import { Stack } from "expo-router";
import { SessionProvider } from "@/context/SessionContext";

export default function Layout() {
	return (
		<SessionProvider>
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
			</Stack>
		</SessionProvider>
	);
}
