import React from "react";

import { useEffect } from "react";
import { Router } from "expo-router";
import {
	Text,
	View,
	StyleSheet,
	TouchableOpacity,
	Image,
	ImageBackground,
	Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useSession } from "@/context/SessionContext";
import { useGlobalStyles } from "@/components/GlobalStyles";
import { supabase } from "@/utils/supabase";
import { QuestCard } from "@/components/QuestCard";
import { IconSymbol } from "@/components/ui/IconSymbol";

const createTwoButtonAlert = (
	title: string,
	subtitle: string,
	onConfirm: () => void,
) => {
	Alert.alert(title, subtitle, [
		{
			text: "Cancel",
			onPress: () => console.log("Cancel Pressed"),
			style: "cancel",
		},
		{
			text: "Continue",
			style: "destructive",
			onPress: () => {
				console.log("Confirmed");
				onConfirm(); // callback
			},
		},
	]);
};

async function rollQuest(userid: string, setQuest: Function) {
	try {
		const { data, error } = await supabase
			.from("quests")
			.select("*")
			.eq("group", 1);

		if (error) {
			console.error("Error fetching quest:", error);
		} else {
			const totalRarity = data.reduce((sum, quest) => sum + quest.rarity, 0);
			const randomValue = Math.random() * totalRarity;
			let cumulativeRarity = 0;

			const selectedQuest = data.find((quest) => {
				cumulativeRarity += quest.rarity;
				return randomValue <= cumulativeRarity;
			});

			if (selectedQuest) {
				console.log("Selected Quest:", selectedQuest);
				try {
					// Check if a quest is already assigned from organization 1
					const { data: existingQuest, error: fetchError } = await supabase
						.from("assigned_quests")
						.select("*")
						.eq("user_id", userid)
						.eq("organization_id", 1)
						.single();

					if (fetchError && fetchError.code !== "PGRST116") {
						// Ignore "No rows found" error
						console.error("Error checking existing quest:", fetchError);
						return;
					}

					if (existingQuest) {
						// Replace the existing quest
						await supabase
							.from("assigned_quests")
							.update({
								quest_id: selectedQuest.id,
								assigned_at: new Date().toISOString(),
							})
							.eq("id", existingQuest.id);
					} else {
						// Add a new quest
						await supabase.from("assigned_quests").insert([
							{
								quest_id: selectedQuest.id,
								user_id: userid,
								assigned_at: new Date().toISOString(),
								organization_id: 1,
							},
						]);
					}

					// Update the state with the new quest
					setQuest({
						assigned_at: new Date().toISOString(),
						id: selectedQuest.id,
						quest_id: selectedQuest.id,
						description: selectedQuest.description,
						name: selectedQuest.name,
						user_id: userid,
						difficulty: selectedQuest.type,
					});
				} catch (error) {
					console.error("Error handling quest assignment:", error);
				}
			} else {
				console.error("No quest selected.");
			}
		}
	} catch (err) {
		console.error("Unexpected error:", err);
	}
}

async function completeQuest(
	userid: string,
	quest_id: number,
	assigned_at: string,
	id: number,
	setQuest: Function,
) {
	try {
		await supabase.from("completed_quests").insert([
			{
				user_id: userid,
				quest_id: quest_id,
				assigned_at: assigned_at,
				completed_at: new Date().toISOString(),
			},
		]);
		await supabase.from("assigned_quests").delete().eq("id", id);
		console.log("Quest certified successfully!");
		rollQuest(userid, setQuest);
	} catch (error) {
		console.error("Error completing quest:", error);
	}
}

async function getOnboardedStatus(uuid: string, router: Router) {
	const { data, error } = await supabase
		.from("profiles")
		.select("onboard_status")
		.eq("id", uuid)
		.single();
	if (data?.onboard_status === false) {
		router.replace("../onboard");
	}
}

type Quest = {
	assigned_at: string;
	id: number;
	quest_id: number;
	description: string;
	name: string;
	user_id: string;
	difficulty: string;
};

export default function Home() {
	const { session } = useSession();
	const router = useRouter();
	const GlobalStyles = useGlobalStyles();

	useEffect(() => {
		console.log(session?.user.id);
		getOnboardedStatus(session?.user.id ?? "", router);
	});

	const [quest, setQuest] = React.useState<Quest | null>(null);

	React.useEffect(() => {
		const fetchQuest = async () => {
			try {
				const { data, error } = await supabase
					.from("assigned_quests")
					.select(
						"id, quest_id(id, name, description, type), user_id, assigned_at",
					)
					.eq("user_id", session?.user.id || "")
					.single();
				if (error) {
					setQuest(null);
					console.error("Error fetching quest:", error);
				} else {
					setQuest({
						id: data.id,
						quest_id: data.quest_id.id,
						description: data.quest_id.description || "",
						name: data.quest_id.name || "",
						user_id: data.user_id,
						assigned_at: data.assigned_at,
						difficulty: data.quest_id.type,
					});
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
		<ImageBackground
			style={GlobalStyles.imageBackground}
			source={require("@/assets/images/homeBackground.png")}>
			<View style={[GlobalStyles.container, { backgroundColor: "" }]}>
				<View
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
						alignItems: "center",
					}}>
					{/* Plus Button */}
					<TouchableOpacity
						style={GlobalStyles.squareButton}
						onPress={async () => {
							createTwoButtonAlert(
								"Reroll Quest",
								"This action cannot be undone. Are you use you want to reroll?",
								() => {
									rollQuest(session?.user.id ?? "", setQuest);
								},
							);
						}}>
						<IconSymbol
							name="dice.fill"
							size={30}
							color="#505168"
							weight="bold"
						/>
					</TouchableOpacity>

					{/* Profile Button */}
					<TouchableOpacity
						onPress={() => {
							router.push("/(tabs)/profile");
						}}>
						<Image
							source={{
								uri: session?.user.user_metadata.picture,
							}}
							style={{
								width: 40,
								height: 40,
								borderRadius: 10,
							}}
						/>
					</TouchableOpacity>
				</View>

				{/* Quest Card */}
				{quest && (
					<QuestCard
						type={quest.difficulty}
						name={quest.name}
						description={quest.description}
						date={`Assigned at: ${new Date(quest.assigned_at).toLocaleString()}`}
					/>
				)}

				{/* Certify Completion Button */}
				<View style={styles.certifyButtonContainer}>
					<TouchableOpacity
						style={GlobalStyles.wideButton}
						onPress={() => {
							createTwoButtonAlert(
								"Complete Quest",
								"This action cannot be undone, and all your friends will know if you're lying about completion.",
								() => {
									completeQuest(
										session?.user.id ?? "",
										quest?.quest_id ?? 0,
										quest?.assigned_at ?? "",
										quest?.id ?? 0,
										setQuest,
									);
								},
							);
						}}>
						<Text style={[GlobalStyles.bodyText, { color: "#000000" }]}>
							Certify Completion
						</Text>
					</TouchableOpacity>
				</View>
			</View>
		</ImageBackground>
	);
}

const styles = StyleSheet.create({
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
