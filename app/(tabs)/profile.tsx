import React from "react";

import { Button, View } from "react-native";
import { supabase } from "@/utils/supabase";
import { useRouter, Router } from "expo-router";
import { useSession } from "@/context/SessionContext";
import { useGlobalStyles } from "@/components/GlobalStyles";

async function signOut(router: Router) {
	const { error } = await supabase.auth.signOut();
	if (error) {
		console.log(error);
	} else {
		router.push("/");
	}
}

async function resetProfile(uuid: string, router: Router) {
	const { data, error } = await supabase
		.from("profiles")
		.upsert({
			username: null,
			dob: null,
			onboard_status: false,
		})
		.eq("uuid", uuid);
	router.replace("/onboard");
}

export default function Profile() {
	const { session } = useSession();
	const GlobalStyles = useGlobalStyles();
	const router = useRouter();

	return (
		<View style={GlobalStyles.container}>
			<Button
				title="Sign Out"
				onPress={() => {
					signOut(router);
				}}
			/>
			<Button
				title="Reset Profile"
				onPress={() => {
					resetProfile(session?.user.id ?? "", router);
				}}
			/>
			<Button
				title="Tutorial"
				onPress={() => {
					router.replace("/tutorial");
				}}
			/>
		</View>
	);
}
