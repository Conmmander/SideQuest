import { supabase } from "@/utils/supabase";
import type { Session } from "@supabase/supabase-js";

export type LeaderboardEntryData = {
	user_id: string;
	username: string;
	totalScore: number;
	rank: number;
};

export const fetchLeaderboard = async (
	session: Session | null,
): Promise<LeaderboardEntryData[]> => {
	const sessionUserId = session?.user?.id;

	const { data, error } = await supabase.from("completed_quests").select(
		`
      user_id,
      quests (
        score
      ),
      profiles (
        username
      )
    `,
	);

	if (error) {
		console.error("Supabase fetch error:", error.message);
		return [];
	}

	// Aggregating total score per user
	const scoreMap: Record<string, { username: string; totalScore: number }> = {};

	for (const row of data) {
		const userId = row.user_id;
		const username = row.profiles?.username || "Unknown";
		const questScore = row.quests?.score || 0;

		if (!scoreMap[userId]) {
			scoreMap[userId] = { username, totalScore: 0 };
		}

		scoreMap[userId].totalScore += questScore;
	}

	// Sort and rank users
	const ranked = Object.entries(scoreMap)
		.map(([user_id, entry]) => ({
			user_id,
			username: entry.username,
			totalScore: entry.totalScore,
		}))
		.sort((a, b) => b.totalScore - a.totalScore)
		.map((entry, index) => ({
			...entry,
			rank: index + 1,
		}));

	// Return top 100 + current user if not already in top
	const topN = 100;
	const topEntries = ranked.slice(0, topN);
	const userEntry = ranked.find((entry) => entry.user_id === sessionUserId);

	const finalList =
		userEntry && !topEntries.find((entry) => entry.user_id === sessionUserId)
			? [...topEntries, userEntry]
			: topEntries;

	return finalList;
};
