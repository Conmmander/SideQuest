import React, { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator, Text } from "react-native";
import { GlobalStyles } from "@/components/GlobalStyles";
import { leaderboardStyles } from "../../components/leaderboardStyles";
import LeaderboardEntry from "../../components/leaderboardEntry";
import { fetchLeaderboard } from "./leaderboardUtils";
import type { LeaderboardEntryData } from "./leaderboardUtils";
import { useSession } from "@/context/SessionContext";

export default function LeaderboardScreen() {
	const { session } = useSession();
	const userId = session?.user?.id;

	const [data, setData] = useState<LeaderboardEntryData[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const load = async () => {
			const result = await fetchLeaderboard(userId);
			setData(result);
			setLoading(false);
		};

		if (userId) load();
	}, [userId]);

	if (loading) {
		return (
			<View style={GlobalStyles.container}>
				<ActivityIndicator size="large" color="#FFFFFF" />
			</View>
		);
	}

	const currentUserEntry = data.find((entry) => entry.user_id === userId);
	const otherEntries = data.filter((entry) => entry.user_id !== userId);

	return (
		<View style={GlobalStyles.container}>
			<FlatList
				data={otherEntries}
				renderItem={({ item, index }) => (
					<LeaderboardEntry
						rank={item.rank}
						username={item.username}
						score={item.totalScore.toString()}
						isTopPlayer={index === 0}
					/>
				)}
				keyExtractor={(item, index) => index.toString()}
			/>

			{currentUserEntry && (
				<>
					<View style={{ height: 30 }} />
					<Text style={{ color: "#fff", fontWeight: "bold", marginBottom: 5 }}>
						Your Rank
					</Text>
					<LeaderboardEntry
						rank={currentUserEntry.rank}
						username={currentUserEntry.username}
						score={currentUserEntry.totalScore.toString()}
						isTopPlayer={false}
					/>
				</>
			)}
		</View>
	);
}
