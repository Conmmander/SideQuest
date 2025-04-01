// FOR TUTORIAL PURPOSES

import React from "react";

import { useSession } from "@/context/SessionContext";
import { View, Text } from "react-native";

// These are equivalent to instance variables in Java
interface GreetingProps {
	greeting?: string;
	exclamationMark?: boolean;
}

// Export function to expose it to other files
export function Greeting({
	greeting = "Hello", // Default constructor values
	exclamationMark = true,
}: GreetingProps) {
	// Session object to interface with database
	const { session } = useSession();

	return (
		<View>
			{/* Control display based on if a session is found */}
			{session ? (
				<Text>
					{greeting}, {session.user.user_metadata.name}
					{exclamationMark ? "!" : "."}
				</Text>
			) : (
				<Text>No user logged in</Text>
			)}
		</View>
	);
}
