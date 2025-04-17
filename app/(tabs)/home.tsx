import React from "react";

import { Link } from "expo-router";
import { Text, View, Button, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useSession } from "@/context/SessionContext";
import { supabase } from "@/utils/supabase";
import { QuestCard } from "@/components/QuestCard";

export default function Home() {
	const { session } = useSession();
	const router = useRouter();

	type Quest = {
		assigned_at: string;
		id: number;
		quest_id: number;
		user_id: string;
	};

	const [quest, setQuest] = React.useState<Quest | null>(null);

	React.useEffect(() => {
		const fetchQuest = async () => {
			try {
				const { data, error } = await supabase
					.from("assigned_quests")
					.select("*")
					.eq("user_id", session?.user.id || "")
					.single();

				if (error) {
					console.error("Error fetching quest:", error);
				} else {
					setQuest(data);
				}
			} catch (err) {
				console.error("Unexpected error:", err);
			}
		};

		if (session?.user) {
			fetchQuest();
		}
	}, [session]);

	return (
		<View style={styles.container}>
			{/* Plus Button */}
			<TouchableOpacity style={styles.plusButton}>
				<Text style={styles.plusButtonText}>+</Text>
			</TouchableOpacity>

			{/* Quest Card */}
			{quest && (
				<QuestCard
					type="easy"
					name={`Quest ID: ${quest.quest_id}`}
					description={`Assigned at: ${new Date(quest.assigned_at).toLocaleString()}`}
				/>
			)}
			<View style={styles.questCard}>
				<View style={styles.questHeader}>
					<Text style={styles.questName}>QUEST NAME</Text>
				</View>
				<Text style={styles.questDescription}>
					At 7am or earlier, begin a run totaling 4 miles at a minimum. Pace /
					time doesn't influence quest completion
				</Text>
			</View>

			{/* Certify Completion Button */}
			<View style={styles.certifyButtonContainer}>
				<Button
					title="CERTIFY COMPLETION"
					color="#D9D9D9" // Example color, adjust as needed
					onPress={() => {
						// Handle certification logic here
						supabase
							.from("completed_quests")
							.insert([
								{
									user_id: session?.user.id,
									quest_id: 1,
									assigned_at: new Date().toISOString(), // Add assigned_at
									completed_at: new Date().toISOString(), // Convert Date to string
								},
							])
							.then((response) => {
								if (response.error) {
									console.error("Error certifying quest:", response.error);
								} else {
									console.log("Quest certified successfully!");
								}
							});
					}}
				/>
			</View>

			{/* Profile Nav Button */}
			<Link href={"/profile"}>
				<Button
					title="Profile"
					onPress={() => {
						router.push("/(tabs)/profile");
					}}></Button>
			</Link>
			<Link href={"/onboard"}>
				<Button
					title="Onboard"
					onPress={() => {
						router.push("/(tabs)/onboard");
					}}></Button>
			</Link>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#505168",
		paddingTop: 60, // Adjust to account for status bar
		paddingHorizontal: 20,
	},
	plusButton: {
		position: "absolute",
		top: 20,
		left: 20,
		backgroundColor: "#D9D9D9", // Example color
		borderRadius: 10,
		width: 40,
		height: 40,
		justifyContent: "center",
		alignItems: "center",
	},
	plusButtonText: {
		color: "#505168",
		fontSize: 24,
		fontWeight: "bold",
	},
	questCard: {
		backgroundColor: "white",
		borderRadius: 15,
		padding: 20,
		marginVertical: 30,
		elevation: 5, // Add shadow
	},
	questHeader: {
		backgroundColor: "#FF8A65", // Example color
		padding: 10,
		borderRadius: 8,
		marginBottom: 10,
	},
	questName: {
		color: "white",
		fontSize: 16,
		fontWeight: "bold",
		textAlign: "center",
	},
	questDescription: {
		fontSize: 16,
		lineHeight: 24,
		color: "#505168",
	},
	certifyButtonContainer: {
		borderRadius: 60,
		overflow: "hidden",
		marginVertical: 10,
	},
});
