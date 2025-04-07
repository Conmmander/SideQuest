import React, { useCallback }  from "react";
import { Text, View, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { IconSymbol } from "@/components/ui/IconSymbol"; // Assuming this component exists
import { useSession } from "@/context/SessionContext";
import { useRouter } from "expo-router";
import { useGroups } from "@/components/groupContext";
import { useFocusEffect } from "@react-navigation/native";

{ /* Static array for early demos */}
{ /*
const groupsData = [
	{ groupName: "GroupName", memberCount: 14, rank: 2 },
	{ groupName: "GroupName", memberCount: 14, rank: 2 },
	// Add more group data as needed
];
*/ }

type GroupItemProps = {
	item: {
		groupName: string;
		memberCount: number;
		rank: number;
	};
};

const GroupItem = ({ item }: GroupItemProps) => (
	<View style={styles.listItem}>
		<Text style={styles.groupName}>{item.groupName}</Text>
		<View style={styles.memberInfo}>
			<IconSymbol name="person.fill" size={20} color="#9C27B0" weight="bold" />
			<Text style={styles.memberCount}>{item.memberCount}</Text>
		</View>
		<View style={styles.rankContainer}>
			<Text style={styles.rankLabel}>Rank</Text>
			<Text style={styles.rankNumber}>#{item.rank}</Text>
		</View>
	</View>
);

export default function GroupsScreen() {
	const { session } = useSession();
	const { groups } = useGroups();
	const router = useRouter();
	return (
		<View style={styles.container}>
			{/* Plus Button */}
			<TouchableOpacity style={styles.plusButton}
			onPress={() => router.push("/(tabs)/newGroup")}>
				<Text style={styles.plusButtonText}>+</Text>
			</TouchableOpacity>

			<FlatList
				data={groups}
				renderItem={({ item }) => <GroupItem item={item} />}
				keyExtractor={(item, index) => index.toString()}
				style={styles.list}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#505168",
		paddingTop: 60, // Adjust to account for status bar
		paddingHorizontal: 15,
	},
	plusButton: {
		position: "absolute",
		top: 20,
		left: 20,
		backgroundColor: "#80CBC4", // Example color
		borderRadius: 20,
		width: 40,
		height: 40,
		justifyContent: "center",
		alignItems: "center",
		zIndex: 1, // Ensure it's above the list
	},
	plusButtonText: {
		color: "white",
		fontSize: 24,
		fontWeight: "bold",
	},
	list: {
		marginTop: 10, // Adjust spacing below the plus button
	},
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
	groupName: {
		fontSize: 18,
		fontWeight: "bold",
		color: "#333",
		flex: 1,
	},
	memberInfo: {
		flexDirection: "row",
		alignItems: "center",
		marginRight: 10,
	},
	memberCount: {
		fontSize: 16,
		color: "#777",
		marginLeft: 5,
	},
	rankContainer: {
		alignItems: "flex-end",
	},
	rankLabel: {
		fontSize: 12,
		color: "#777",
		textAlign: "right",
	},
	rankNumber: {
		fontSize: 18,
		fontWeight: "bold",
		color: "#333",
		textAlign: "right",
	},
});
