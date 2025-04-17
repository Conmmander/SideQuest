import React from "react";

import { View, Text } from "react-native";
import { useSession } from "@/context/SessionContext";

import { useGlobalStyles } from "@/components/GlobalStyles";

export default function Archive() {
	const { session } = useSession();
	const GlobalStyles = useGlobalStyles();
	return (
		<View style={GlobalStyles.container}>
			<Text>Archive</Text>
		</View>
	);
}
