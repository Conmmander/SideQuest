import React from "react";
import Auth from "@/components/Auth";

import { Text, View } from "react-native";

export default function Index() {
	return (
		<View
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
			}}>
			<Text
				style={{
					fontSize: 30,
					justifyContent: "center",
					textAlign: "center",
				}}>
				Welcome to SideQuest
			</Text>
			<Auth />
		</View>
	);
}
