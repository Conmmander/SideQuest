// FOR TUTORIAL PURPOSES

import React from "react";

import { View } from "react-native";
import { useGlobalStyles } from "@/components/GlobalStyles"; // Use globally defined styles for consistency
import { useSession } from "@/context/SessionContext"; // Used for the user's login session details
import { supabase } from "@/utils/supabase"; // Used to interact with the database

// MUST export DEFAULT to expose page to Expo Router
export default function Page() {
	const GlobalStyles = useGlobalStyles();
	const { session } = useSession();

	return (
		<View
			style={
				GlobalStyles.container /* IMPORTANT: Must be used so renders properly on iOS. */
			}></View>
	);
}
