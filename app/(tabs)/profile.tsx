import React from "react";

import { Button, View } from "react-native";
import { supabase } from "@/utils/supabase";
import { router } from "expo-router";
import { useSession } from "@/context/SessionContext";

async function signOut() {
	const { error } = await supabase.auth.signOut();
	if (error) {
		console.log(error);
	} else {
		router.push("/");
	}
}

export default function Profile() {
	const { session } = useSession();

	return (
		<View style={{ padding: 15 }}>
			<Button title="Sign Out" onPress={signOut} />
		</View>
	);
}
