//import * as React from "react"; //no React used so not needed for now
import { View, Text, StyleSheet } from "react-native";
import { leaderboardStyles } from "./leaderboardStyles";

interface LeaderboardEntryProps {
	rank: number;
	username: string;
	score: string;
	isTopPlayer?: boolean;
}

const LeaderboardEntry: React.FC<LeaderboardEntryProps> = ({
	rank,
	username,
	score,
	isTopPlayer = false,
}) => {
	// Format the rank with a # prefix
	const formattedRank = `#${rank}`;

	return (
		<View
			style={[
				leaderboardStyles.entryContainer,
				isTopPlayer && leaderboardStyles.topPlayerContainer,
			]}>
			<View style={leaderboardStyles.rankContainer}>
				<View style={leaderboardStyles.rankTextContainer}>
					<Text style={leaderboardStyles.rankLabel}>Rank</Text>
				</View>
				<View style={leaderboardStyles.rankNumberContainer}>
					<Text style={leaderboardStyles.rankNumber}>{formattedRank}</Text>
				</View>
			</View>

			<View style={leaderboardStyles.userInfoContainer}>
				<View style={leaderboardStyles.usernameContainer}>
					<Text style={leaderboardStyles.username}>{username}</Text>
				</View>
				<View style={leaderboardStyles.scoreContainer}>
					<Text style={leaderboardStyles.score}>{score}</Text>
				</View>
			</View>
		</View>
	);
};

export default LeaderboardEntry;
