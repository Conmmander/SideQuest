import React, { useState } from "react";
import Auth from "@/components/Auth";
import {
	Text,
	View,
	StyleSheet,
	TextInput,
	TouchableOpacity,
	Image,
} from "react-native";

export default function CreateAccountScreen() {
	const [username, setUsername] = useState("");
	const [dateOfBirth, setDateOfBirth] = useState("");

	return (
		<View style={styles.container}>
			<Text style={styles.title}>CREATE AN ACCOUNT</Text>
			<Text style={styles.subtitle}>
				Choose a Username and sign in with Google to begin your journey
			</Text>

			<TextInput
				style={styles.input}
				placeholder="Username"
				value={username}
				onChangeText={setUsername}
				placeholderTextColor="#BDBDBD"
			/>

			<TextInput
				style={styles.input}
				placeholder="Date of Birth"
				value={dateOfBirth}
				onChangeText={setDateOfBirth}
				placeholderTextColor="#BDBDBD"
			/>

			<Auth />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#505168",
		alignItems: "center",
		justifyContent: "center",
		padding: 30,
	},
	title: {
		fontSize: 28,
		fontWeight: "bold",
		color: "white",
		marginBottom: 20,
		textAlign: "center",
	},
	subtitle: {
		fontSize: 16,
		color: "#D9D9D9",
		marginBottom: 40,
		textAlign: "center",
		paddingHorizontal: 20,
	},
	input: {
		backgroundColor: "#D9D9D9",
		borderRadius: 10,
		paddingVertical: 15,
		paddingHorizontal: 20,
		marginBottom: 20,
		width: "100%",
		fontSize: 16,
		color: "#333",
	},
	googleButton: {
		backgroundColor: "white",
		borderRadius: 10,
		paddingVertical: 15,
		paddingHorizontal: 20,
		width: "100%",
		alignItems: "center",
		flexDirection: "row",
		justifyContent: "center",
	},
	googleIcon: {
		width: 24,
		height: 24,
		marginRight: 10,
	},
	googleButtonText: {
		fontSize: 16,
		fontWeight: "bold",
		color: "#333",
	},
});
