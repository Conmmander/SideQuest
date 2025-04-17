import React, { useEffect, useState } from "react";

import { Button, ImageBackground, TouchableOpacity, View } from "react-native";
import { supabase } from "@/utils/supabase";
import { useRouter, Router } from "expo-router";
import { useSession } from "@/context/SessionContext";
import { useGlobalStyles } from "@/components/GlobalStyles";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { Text, Alert, Image } from "react-native";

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

const createTwoButtonAlert = (
	title: string,
	subtitle: string,
	onConfirm: () => void,
) => {
	Alert.alert(title, subtitle, [
		{
			text: "Cancel",
			onPress: () => console.log("Cancel Pressed"),
			style: "cancel",
		},
		{
			text: "Continue",
			style: "destructive",
			onPress: () => {
				console.log("Confirmed");
				onConfirm(); // callback
			},
		},
	]);
};

export default function Profile() {
	const { session } = useSession();
	const GlobalStyles = useGlobalStyles();
	const router = useRouter();
	const [username, setUsername] = useState("");
	const [accountCreated, setAccountCreated] = useState("");

	useEffect(() => {
		if (!session?.user?.id) return;

		const getUsername = async () => {
			const { data, error } = await supabase
				.from("profiles")
				.select("username")
				.eq("id", session.user.id)
				.single();

			if (error) {
				console.error("Error fetching username:", error.message);
				return;
			}

			setUsername(data?.username || "loading...");
		};

		const getAccountCreated = async () => {
			const { data, error } = await supabase
				.from("profiles")
				.select("created_at")
				.eq("id", session.user.id)
				.single();

			if (error) {
				console.error("Error fetching username:", error.message);
				return;
			}

			setAccountCreated(
				new Date(data?.created_at).toLocaleDateString(undefined, {
					year: "numeric",
					month: "long",
					day: "numeric",
				}),
			);
		};

		getUsername();
		getAccountCreated();
	}, [session?.user?.id]);

	return (
		<ImageBackground
			style={GlobalStyles.imageBackground}
			source={require("@/assets/images/genericBackground1.png")}>
			<View style={[GlobalStyles.container, { backgroundColor: "" }]}>
				{/* Back Button */}
				<TouchableOpacity
					style={GlobalStyles.squareButton}
					onPress={() => {
						router.back();
					}}>
					<IconSymbol
						name="chevron.left"
						size={30}
						color="#505168"
						weight="bold"
					/>
				</TouchableOpacity>

				<View style={GlobalStyles.centeredVStack}>
					<Image
						source={{
							uri: session?.user.user_metadata.picture,
						}}
						style={{
							width: 128,
							height: 128,
							borderRadius: 1000,
						}}
					/>
					<Text style={GlobalStyles.heading}>{username}</Text>
					<Text style={GlobalStyles.bodyText}>
						Member Since: {accountCreated}
					</Text>
				</View>

				{/* Reset Profile Button */}
				<TouchableOpacity
					style={GlobalStyles.wideButton}
					onPress={() => {
						createTwoButtonAlert(
							"Reset Profile",
							"This action cannot be undone.",
							() => {
								resetProfile(session?.user.id ?? "", router);
							},
						);
					}}>
					<Text style={[GlobalStyles.bodyText, { color: "#FF0000" }]}>
						Reset Profile
					</Text>
				</TouchableOpacity>

				{/* Sign Out Button */}
				<TouchableOpacity
					style={GlobalStyles.wideButton}
					onPress={() => {
						createTwoButtonAlert("Sign Out", "Are you sure?", () => {
							signOut(router);
						});
					}}>
					<Text style={[GlobalStyles.bodyText, { color: "#FF0000" }]}>
						Sign Out
					</Text>
				</TouchableOpacity>
			</View>
		</ImageBackground>
	);
}
