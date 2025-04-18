import React, { useEffect, useState, useRef } from "react";
import { View, FlatList, ActivityIndicator, SafeAreaView } from "react-native";
import { useGlobalStyles } from "@/components/GlobalStyles";
import { leaderboardStyles } from "@/components/leaderboardStyles";
import LeaderboardEntry from "@/components/leaderboardEntry";
import { fetchLeaderboard } from "./leaderboardUtils";
import { loadFonts } from "@/components/font";
import type { LeaderboardEntryData } from "./leaderboardUtils";
import { useSession } from "@/context/SessionContext";

export default function LeaderboardScreen() {
	const { session } = useSession();
	const global = useGlobalStyles();
	const [data, setData] = useState<LeaderboardEntryData[]>([]);
	const [loading, setLoading] = useState(true);
	const listRef = useRef<FlatList<LeaderboardEntryData>>(null);

	useEffect(() => {
		const load = async () => {
			if (!session) return;
			const result = await fetchLeaderboard(session);
			setData(result);
			setLoading(false);

			// scroll to current user's entry once data is ready
			const userIndex = result.findIndex(
				(entry) => entry.user_id === session.user.id,
			);
			if (userIndex !== -1 && listRef.current) {
				// Timeout lets the list render before scrolling
				setTimeout(() => {
					listRef.current?.scrollToIndex({ index: userIndex, animated: true });
				}, 100);
			}
		};

		load();
	}, [session]);

	if (loading) {
		return (
			<SafeAreaView style={global.container}>
				<ActivityIndicator size="large" color="#FFFFFF" />
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView style={global.container}>
			<FlatList
				ref={listRef}
				data={data}
				keyExtractor={(item) => item.user_id}
				renderItem={({ item, index }) => (
					<LeaderboardEntry
						rank={item.rank}
						username={item.username}
						score={item.totalScore.toString()}
						isTopPlayer={index === 0}
					/>
				)}
				getItemLayout={(_, index) => ({
					length: 70,
					offset: 70 * index,
					index,
				})}
				initialNumToRender={20}
			/>
		</SafeAreaView>
	);
}
