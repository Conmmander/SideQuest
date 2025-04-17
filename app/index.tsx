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
				backgroundColor: "#505168",
			}}>
			<Text
				style={{
					fontSize: 30,
					justifyContent: "center",
					textAlign: "left",
					color: "#FFFFFF",
				}}>
				Welcome to SideQuest
			</Text>
			<Auth />
		</View>
	);
}
