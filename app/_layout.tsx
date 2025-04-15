import React from "react";

import { Stack } from "expo-router";
import { SessionProvider } from "@/context/SessionContext";
import { supabase } from "@/utils/supabase";

export default function Layout() {
	console.log(supabase.auth.getUser());
	async function fetchUserProfile() {
		const { data, error } = await supabase
			.from("profiles")
			.select("*")
			.eq("id", (await supabase.auth.getUser()).data?.user?.id)
			.single();

		if (error) {
			console.error("Error fetching user profile: ", error);
			return null;
		}

		return data;
	}

	fetchUserProfile().then((profile) => {
		console.log("User profile:", profile);
	});
	return (
		<SessionProvider>
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
			</Stack>
		</SessionProvider>
	);
}
