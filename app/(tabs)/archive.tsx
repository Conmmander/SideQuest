import React from "react";

import { View, Text } from "react-native";
import { useSession } from "@/context/SessionContext";

export default function Archive() {
	const { session } = useSession();
	return (
		<View>
			<Text>Archive</Text>
		</View>
	);
}
