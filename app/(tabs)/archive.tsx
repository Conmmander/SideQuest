import React from "react";

import { View, Text } from "react-native";
import { useSession } from "@/context/SessionContext";

import { GlobalStyles } from "@/components/GlobalStyles";

export default function Archive() {
	const { session } = useSession();
	return (
		<View style={GlobalStyles.container}>
			<Text>Archive</Text>
		</View>
	);
}
