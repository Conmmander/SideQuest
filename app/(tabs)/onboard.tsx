import React, { useState } from "react";
import {
	View,
	Text,
	TextInput,
	Button,
	StyleSheet,
	Pressable,
	Platform,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useSession } from "@/context/SessionContext";
import { GlobalStyles } from "@/components/GlobalStyles";
import { supabase } from "@/utils/supabase";
import { SafeAreaView } from "react-native-safe-area-context";

async function getStatus() {
	const { session } = useSession();
	const { data, error } = await supabase.from("profiles").select("*");
	if (error) {
		console.error("Error fetching onboard_status:", error);
		return null;
	} else {
		console.log(data);
	}
}

export default function Onboard() {
	const [username, setUsername] = useState("");
	const [dob, setDob] = useState<Date | null>(null);
	const [showPicker, setShowPicker] = useState(false);

	const handleDateChange = (event: any, selectedDate?: Date) => {
		setShowPicker(false);
		if (selectedDate) {
			setDob(selectedDate);
		}
	};

	const formattedDob = dob
		? dob.toLocaleDateString(undefined, {
				year: "numeric",
				month: "long",
				day: "numeric",
			})
		: "Select your date of birth";

	{
		/* This is what happens when a user submits */
	}
	const handleSubmit = () => {
		console.log("Username:", username);
		console.log("Date of Birth:", dob?.toISOString());
		getStatus();
	};

	return (
		<SafeAreaView style={GlobalStyles.safeAreaViewContainer}>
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
						onChangeText={setUsername}
					/>

					<Text style={styles.label}>Date of Birth</Text>
					<Pressable
						onPress={() => setShowPicker(true)}
						style={styles.dateButton}>
						<Text style={styles.dateText}>{formattedDob}</Text>
					</Pressable>

					{showPicker && (
						<DateTimePicker
							value={dob || new Date(2000, 0, 1)}
							mode="date"
							display={Platform.OS === "ios" ? "spinner" : "default"}
							onChange={handleDateChange}
							maximumDate={new Date()}
						/>
					)}

					<Button
						disabled={!(username != null && dob != null)}
						title="Continue"
						onPress={handleSubmit}
					/>
				</View>
			</View>
		</SafeAreaView>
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
