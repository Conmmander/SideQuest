import { AppState } from "react-native";
import { supabase } from "@/utils/supabase";
import { router } from "expo-router";
import { Text, View, Button } from "react-native";

export default function CreateAccount() {
	return (
		<View
			style={{
				justifyContent: "center",
				alignItems: "center",
				marginVertical: 20,
				borderRadius: 40,
				overflow: "hidden",
			}}>
			<Button title="Create an Account" color="#D9D9D9" onPress={() => {}} />
		</View>
	);
}
