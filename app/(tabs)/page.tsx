// FOR TUTORIAL PURPOSES

import React from "react";

import { Greeting } from "@/components/Greeting";
import { View } from "react-native";

// MUST export DEFAULT to expose page to Expo Router
export default function Page() {
	return (
		<View>
			{/* Uses default constructor in Greeting.tsx */}
			<Greeting />

			{/* Changes greeting to Bonjour */}
			<Greeting greeting="Bonjour" />

			{/* Changes greeting to Hola, disables exclamation mark */}
			<Greeting greeting="Hola" exclamationMark={false} />
		</View>
	);
}
