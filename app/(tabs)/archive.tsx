import React, { useEffect, useState } from "react";
import {
	View,
	Text,
	FlatList,
	ActivityIndicator,
	ScrollView,
	RefreshControl,
	VirtualizedList,
} from "react-native";
import { useSession } from "@/context/SessionContext";
import { QuestCard } from "@/components/QuestCard";
import { supabase } from "@/utils/supabase";
import { useGlobalStyles } from "@/components/GlobalStyles";

type Quest = {
	id: number;
	name: string;
	description: string;
	type: string;
	date: string; // completed_at from completed_quests
};

export default function Archive() {
	const { session } = useSession();
	const GlobalStyles = useGlobalStyles();
	const [completedQuests, setCompletedQuests] = useState<Quest[]>([]);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);

	useEffect(() => {
		if (session?.user?.id) {
			fetchCompletedQuests();
		}
	}, [session]);

	const fetchCompletedQuests = async () => {
		if (!session?.user?.id) return; // guard clause for safety (makes typescript happy)

		setLoading(true);

		const { data, error } = await supabase
			.from("completed_quests")
			.select("completed_at, quest_id, quests(name, description, type)")
			.eq("user_id", session.user.id)
			.order("completed_at", { ascending: false });

		if (error) {
			console.error("Error fetching completed quests:", error);
		} else {
			const parsed = data.map((entry) => ({
				id: entry.quest_id,
				name: entry.quests.name,
				description: entry.quests.description,
				type: entry.quests.type,
				date: entry.completed_at, // captured from parent table
			}));
			setCompletedQuests(parsed);
		}

		setLoading(false);
	};

	if (loading) {
		return (
			<View style={GlobalStyles.container}>
				<ActivityIndicator size="large" />
			</View>
		);
	}

	if (completedQuests.length === 0) {
		return (
			<View style={GlobalStyles.container}>
				<Text style={{ fontSize: 16, textAlign: "center" }}>
					You haven't completed any quests yet.
				</Text>
			</View>
		);
	}

	return (
		<View style={GlobalStyles.container}>
			<FlatList
				refreshControl={
					<RefreshControl
						refreshing={refreshing}
						onRefresh={() => {
							setRefreshing(true);
							setTimeout(() => {
								setRefreshing(false);
								fetchCompletedQuests();
							}, 1000);
						}}
					/>
				}
				data={completedQuests}
				keyExtractor={(item) => item.id.toString() + item.date}
				renderItem={({ item }) => (
					<QuestCard
						type={item.type}
						name={item.name}
						description={item.description}
						date={item.date}
					/>
				)}
			/>
		</View>
	);
}
