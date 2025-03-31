import React from "react";
import Auth from "@/components/Auth";
import CreateAccount from "@/components/CreateAccount";

import { Text, View } from "react-native";

export default function Index() {
	return (
		<View
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
				backgroundColor: "#505168",
			}}>
			<Text
				style={{
					fontSize: 30,
					justifyContent: "center",
					textAlign: "left",
				}}>
				Welcome to SideQuest
			</Text>
			<Text
				style={{
					fontSize: 20,
					justifyContent: "center",
					textAlign: "center",
				}}>
				Choose a Username and sign in with Google to begin your journey
			</Text>
			<CreateAccount />
			<Auth />
		</View>
	);
}
