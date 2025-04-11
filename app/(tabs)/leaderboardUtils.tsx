import { supabase } from "@/utils/supabase";

export interface LeaderboardEntryData {
	rank: number;
	username: string;
	totalScore: number;
	user_id: string;
}

export const fetchLeaderboard = async (sessionUserId?: string) => {
	const { data, error } = await supabase
		.from("completed_quests")
		.select("user_id, quest_id, quests(score), profiles(username)");

	if (error) {
		console.error("Failed to fetch leaderboard data:", error);
		return [];
	}

	const scoreMap: Record<string, { username: string; totalScore: number }> = {};

	for (const row of data) {
		const userId = row.user_id;
		const username = row.profiles?.[0]?.username;
		const questScore = row.quests?.[0]?.score || 0;

		if (!scoreMap[userId]) {
			scoreMap[userId] = { username, totalScore: 0 };
		}

		scoreMap[userId].totalScore += questScore;
	}

	// Rank users by score
	const ranked = Object.entries(scoreMap)
		.map(([userId, entry]) => ({ ...entry, user_id: userId }))
		.sort((a, b) => b.totalScore - a.totalScore)
		.map((entry, index) => ({ ...entry, rank: index + 1 }));

	const topN = 100;
	const topEntries = ranked.slice(0, topN);

	// Ensure current user is included if not in top
	const userEntry = ranked.find((entry) => entry.user_id === sessionUserId);
	const isUserInTop = topEntries.some(
		(entry) => entry.user_id === sessionUserId,
	);

	const finalList = isUserInTop
		? topEntries
		: userEntry
			? [...topEntries, userEntry]
			: topEntries;

	return finalList;
};
