import React from "react";
import { Text, View, StyleSheet, FlatList } from "react-native";
import { useSession } from "@/context/SessionContext";
import { useGlobalStyles } from "@/components/GlobalStyles";

const leaderboardData = [
	{ rank: 1, username: "PinTheTopPlayer", score: "10000000" },
	{ rank: "#1368", username: "unavrgjoe", score: "185045" },
	{ rank: "13678", username: "unavrgjoe", score: "185045" },
	{ rank: "13678", username: "unavrgjoe", score: "185045" },
	{ rank: "13678", username: "unavrgjoe", score: "185045" },
	{ rank: "13678", username: "unavrgjoe", score: "185045" },
	{ rank: "13678", username: "unavrgjoe", score: "185045" },
	{ rank: "13678", username: "unavrgjoe", score: "185045" },
	{ rank: "13678", username: "unavrgjoe", score: "185045" },
	{ rank: "13678", username: "unavrgjoe", score: "185045" },
	{ rank: "13678", username: "unavrgjoe", score: "185045" },
	{ rank: "13678", username: "unavrgjoe", score: "185045" },
];

interface LeaderboardItemProps {
	item: {
		rank: number | string;
		username: string;
		score: string;
	};
}

const LeaderboardItem: React.FC<LeaderboardItemProps> = ({ item }) => (
	<View style={styles.listItem}>
		<View style={styles.rankContainer}>
			<Text style={styles.rankLabel}>Rank</Text>
			<Text style={styles.rankNumber}>{item.rank}</Text>
		</View>
		<Text style={styles.username}>{item.username}</Text>
		<Text style={styles.score}>{item.score}</Text>
	</View>
);

export default function LeaderboardScreen() {
	const { session } = useSession();
	const GlobalStyles = useGlobalStyles();
	return (
		<View style={GlobalStyles.container}>
			<FlatList
				data={leaderboardData}
				renderItem={({ item }) => <LeaderboardItem item={item} />}
				keyExtractor={(item, index) => index.toString()}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	listItem: {
		backgroundColor: "#D9D9D9",
		borderRadius: 10,
		paddingVertical: 15,
		paddingHorizontal: 20,
		marginBottom: 10,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
	},
	rankContainer: {
		alignItems: "flex-start",
	},
	rankLabel: {
		fontSize: 12,
		color: "#777",
	},
	rankNumber: {
		fontSize: 18,
		fontWeight: "bold",
		color: "#333",
	},
	username: {
		fontSize: 16,
		color: "#333",
		flex: 1,
		textAlign: "center",
	},
	score: {
		fontSize: 16,
		color: "#333",
		fontWeight: "bold",
	},
});
