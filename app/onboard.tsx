import React, { useState } from "react";
import {
	View,
	Text,
	TextInput,
	Button,
	StyleSheet,
	Pressable,
} from "react-native";
import DatePicker from "react-native-date-picker";
import { useSession } from "@/context/SessionContext";
import { supabase } from "@/utils/supabase";
import { useGlobalStyles } from "@/components/GlobalStyles";
import { Router, useRouter } from "expo-router";

async function handleSubmit(
	uuid: string,
	desiredUsername: string,
	inputDob: Date,
	router: Router,
) {
	// Check if the user is at least 13 years old
	const today = new Date();
	const thirteenYearsAgo = new Date(
		today.getFullYear() - 13,
		today.getMonth(),
		today.getDate(),
	);

	if (desiredUsername === null || desiredUsername === "") {
		alert("Please enter a username.");
		return;
	} else if (inputDob > thirteenYearsAgo) {
		alert("You must be at least 13 years old to sign up.");
		return;
	}

	const { data, error } = await supabase
		.from("profiles")
		.select("*")
		.eq("username", desiredUsername)
		.single();

	if (data === null) {
		const { data, error } = await supabase
			.from("profiles")
			.upsert({
				username: desiredUsername,
				dob: inputDob.toISOString(), // Convert Date to ISO string
				onboard_status: true,
			})
			.eq("uuid", uuid);

		router.push("/tutorial");
	} else {
		alert("Username taken.");
	}
}

export default function Onboard() {
	const [username, setUsername] = useState("");
	const [dob, setDob] = useState(new Date());
	const [open, setOpen] = useState(false);
	const GlobalStyles = useGlobalStyles();
	const { session } = useSession();
	const router = useRouter();

	const formattedDob = dob
		? dob.toLocaleDateString(undefined, {
				year: "numeric",
				month: "long",
				day: "numeric",
			})
		: "Select your date of birth";

    const handleUsernameChange = (text: string) => {
        if (text.length <= 25) { setUsername(text); }
        else { alert("Username cannot be longer than 25 characters."); }
    };

	return (
		<View style={GlobalStyles.container}>
			<Text style={GlobalStyles.heading}>Welcome to SideQuest.</Text>
			<Text style={GlobalStyles.subheading}>
				Looks like this is your first time using SideQuest.
			</Text>
			<Text style={GlobalStyles.subheading}>Let's get started.</Text>

			<View style={styles.form}>
				<Text style={styles.label}>Username</Text>
				<TextInput
					style={styles.input}
					placeholder="Enter a username"
					value={username}
					onChangeText={handleUsernameChange}
					maxLength={25}
				/>

				<Text style={styles.label}>Date of Birth</Text>

				<Pressable onPress={() => setOpen(true)} style={styles.dateButton}>
					<Text style={styles.dateText}>{formattedDob}</Text>
				</Pressable>

				<DatePicker
					modal
					mode="date"
					open={open}
					date={dob}
					title={"Your Birthday"}
					onConfirm={(date) => {
						setOpen(false);
						setDob(date);
					}}
					onCancel={() => {
						setOpen(false);
					}}
				/>

				<Button
					disabled={!(username != null && dob != null)}
					title="Continue"
					onPress={() => {
						handleSubmit(session?.user.id ?? "", username, dob, router);
					}}
				/>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	form: {
		marginTop: 30,
		width: "100%",
		color: "#FFFFFF",
	},
	label: {
		marginBottom: 8,
		fontSize: 16,
		fontWeight: "600",
		color: "#FFFFFF",
	},
	input: {
		borderWidth: 1,
		borderColor: "#FFFFFF",
		borderRadius: 6,
		padding: 10,
		marginBottom: 20,
		fontSize: 16,
		color: "#FFFFFF",
	},
	dateButton: {
		borderWidth: 1,
		borderColor: "#FFFFFF",
		borderRadius: 6,
		padding: 10,
		marginBottom: 20,
	},
	dateText: {
		fontSize: 16,
		color: "#FFFFFF",
	},
});
