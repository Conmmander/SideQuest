import {
	GoogleSignin,
	GoogleSigninButton,
} from "@react-native-google-signin/google-signin";
import { AppState } from "react-native";
import { supabase } from "@/utils/supabase";
import { router } from "expo-router";
import { Session } from "@supabase/supabase-js";
import { useState, useEffect } from "react";

AppState.addEventListener("change", (state) => {
	if (state === "active") {
		supabase.auth.startAutoRefresh();
	} else {
		supabase.auth.stopAutoRefresh();
	}
});

const signIn = async () => {
	try {
		await GoogleSignin.hasPlayServices();
		const response = await GoogleSignin.signIn();
		console.log(JSON.stringify(response, null, 2));

		if (response.data?.idToken) {
			const { data, error } = await supabase.auth.signInWithIdToken({
				provider: "google",
				token: response.data.idToken,
			});
			console.log(error, data);
			router.replace("/(tabs)/home");
		} else {
			throw new Error("No ID Token");
		}
	} catch (error) {
		console.log(error);
	}
};

export default function Auth() {
	const [session, setSession] = useState<Session | null>(null);

	useEffect(() => {
		supabase.auth.getSession().then(({ data: { session } }) => {
			setSession(session);
			if (session) {
				router.replace("/(tabs)/home");
			}
		});

		supabase.auth.onAuthStateChange((_event, session) => {
			setSession(session);
		});
	}, []);
	GoogleSignin.configure({
		scopes: ["profile"],
		iosClientId: process.env.EXPO_PUBLIC_IOS_CLIENT_ID,
		webClientId: process.env.EXPO_PUBLIC_WEB_CLIENT_ID,
	});
	return (
		<>
			<GoogleSigninButton
				size={GoogleSigninButton.Size.Wide}
				color={GoogleSigninButton.Color.Light}
				onPress={signIn}
			/>
		</>
	);
}
