import React, { useEffect, useState, useRef } from "react";
import {
	FlatList,
	ActivityIndicator,
	SafeAreaView,
	RefreshControl,
} from "react-native";
import { useGlobalStyles } from "@/components/GlobalStyles";
import LeaderboardEntry from "@/components/leaderboardEntry";
import { fetchLeaderboard } from "../../utils/leaderboardUtils";
import type { LeaderboardEntryData } from "../../utils/leaderboardUtils";
import { useSession } from "@/context/SessionContext";

export default function LeaderboardScreen() {
	const { session } = useSession();
	const global = useGlobalStyles();
	const [data, setData] = useState<LeaderboardEntryData[]>([]);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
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
				refreshControl={
					<RefreshControl
						refreshing={refreshing}
						onRefresh={() => {
							setRefreshing(true);
							setTimeout(async () => {
								setRefreshing(false);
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
										listRef.current?.scrollToIndex({
											index: userIndex,
											animated: true,
										});
									}, 100);
								}
							}, 1000);
						}}
					/>
				}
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
