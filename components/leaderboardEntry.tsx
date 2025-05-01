import React from "react";
import { View, Text } from "react-native";
import { leaderboardStyles } from "@/components/leaderboardStyles";

type Props = {
	rank: number;
	username: string;
	score: string;
	isTopPlayer?: boolean;
};

export default function LeaderboardEntry({
	rank,
	username,
	score,
	isTopPlayer = false,
}: Props) {
	return (
		<View
			style={[
				leaderboardStyles.entryWrapper,
				isTopPlayer && leaderboardStyles.topPlayerSpacing,
			]}>
			<View style={leaderboardStyles.entryContainer}>
				<View style={leaderboardStyles.rankContainer}>
					<View style={leaderboardStyles.rankTextContainer}>
						<Text style={[leaderboardStyles.rankLabel]}>RANK</Text>
					</View>
					<View style={leaderboardStyles.rankNumberContainer}>
						<Text style={leaderboardStyles.rankNumber}>{rank}</Text>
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
		</View>
	);
}
