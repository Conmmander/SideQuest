import React, { useCallback, useState } from "react";
import { Text, View, StyleSheet, FlatList, TouchableOpacity, Modal, Pressable } from "react-native";
import { IconSymbol } from "@/components/ui/IconSymbol"; // Assuming this component exists
import { useSession } from "@/context/SessionContext";
import { GlobalStyles } from "@/components/GlobalStyles";
import { useRouter } from "expo-router";
import { useGroups } from "@/components/groupContext";
import { useFocusEffect } from "@react-navigation/native";

{
	/* Static array for early demos */
}
{
	/*
const groupsData = [
	{ groupName: "GroupName", memberCount: 14, rank: 2 },
	{ groupName: "GroupName", memberCount: 14, rank: 2 },
	// Add more group data as needed
];
*/
}

type GroupItemProps = {
	item: {
		groupName: string;
		memberCount: number;
		rank: number;
	};
	index: number;
	onPressRemove: (index: number) => void;
};

const GroupItem = ({ item, index, onPressRemove }: GroupItemProps) => (
	<View style={styles.listItem}>
		{ /* LEFT: Remove Group Button */}
		<View style={styles.leftSection}>
			<TouchableOpacity onPress={() => onPressRemove(index)} style={styles.removeButton}>
				<Text style={styles.removeButtonText}>×</Text>
			</TouchableOpacity>
		</View>

		{ /* MIDDLE: Group Name and Member Info */ }
		<View style={styles.middleSection}>
			<Text style={styles.groupName}>{item.groupName}</Text>
			<View style={styles.memberInfo}>
				<IconSymbol name="person.fill" size={20} color="#9C27B0" weight="bold" />
				<Text style={styles.memberCount}>{item.memberCount}</Text>
			</View>
		</View>
		
		{ /* RIGHT: Rank */ }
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

	const [modalVisible, setModalVisible] = useState(false);
	const [groupToRemove, setGroupToRemove] = useState<number | null>(null);

	const handleRemoveGroup = () => {
		if (groupToRemove !== null) {
			groups.splice(groupToRemove, 1);
			setModalVisible(false);
			setGroupToRemove(null);
		}
	};

	return (
		<View style={GlobalStyles.container}>
			{/* Plus Button */}
			<TouchableOpacity
				style={styles.plusButton}
				onPress={() => router.push("/(tabs)/newGroup")}>
				<Text style={styles.plusButtonText}>+</Text>
			</TouchableOpacity>

			<FlatList
				data={groups}
				renderItem={({ item, index }) => 
				<GroupItem 
					item={item} 
					index={index}
					onPressRemove={(i) => { 
						setGroupToRemove(i);
						setModalVisible(true);
					}}
				/>}
				keyExtractor={(item, index) => index.toString()}
				style={styles.list}
			/>

			<Modal
				animationType="fade"
				transparent={true}
				visible={modalVisible}
				onRequestClose={() => setModalVisible(false)}>
				<View style={styles.modalOverlay}>
					<View style={styles.modalContent}>
						<Text style={styles.modalText}>Do you want to leave the group?</Text>
						<View style={styles.modalButtons}>
							<Pressable style={styles.modalYesButton} onPress={handleRemoveGroup}>
								<Text style={styles.modalButtonText}>Yes</Text>
							</Pressable>
							<Pressable style={styles.modalNoButton} onPress={() => setModalVisible(false)}>
								<Text style={styles.modalButtonText}>No</Text>
							</Pressable>
						</View>
					</View>
				</View>
			</Modal>
		</View>
	);
}

const styles = StyleSheet.create({
	plusButton: {
		position: "absolute",
		top: 20,
		left: 20,
		backgroundColor: "#D9D9D9", // Example color
		borderRadius: 10,
		width: 40,
		height: 40,
		justifyContent: "center",
		alignItems: "center",
	},
	plusButtonText: {
		color: "#505168",
		fontSize: 24,
		fontWeight: "bold",
	},
	list: {
		marginTop: 60, // Adjust spacing below the plus button
	},
	listItem: {
		backgroundColor: "#D9D9D9",
		borderRadius: 10,
		paddingVertical: 10,
		paddingHorizontal: 10,
		marginBottom: 10,
		flexDirection: "row",
		alignItems: "center",
	},
	groupName: {
		fontSize: 18,
		fontWeight: "bold",
		color: "#333",
	},
	leftSection: {
		width: 30,
		alignItems: "center",
		justifyContent: "center",
	},	
	middleSection: {
		flex: 1,
		justifyContent: "center",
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
	removeButton: {
		width: 20,
		height: 40,
		alignItems: "center",
		justifyContent: "center",
	},
	removeButtonText: {
		color: "#FF715B",
		fontSize: 30,
		fontWeight: "bold",
	},
	modalOverlay: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#00000080",
	},
	modalContent: {
		backgroundColor: "#fff",
		borderRadius: 10,
		padding: 20,
		width: "80%",
		alignItems: "center",
	},
	modalText: {
		fontSize: 18,
		marginBottom: 20,
		textAlign: "center",
	},
	modalButtons: {
		flexDirection: "row",
		justifyContent: "space-between",
		width: "100%",
	},
	modalNoButton: {
		flex: 1,
		marginHorizontal: 10,
		paddingVertical: 10,
		backgroundColor: "#D9D9D9",
		borderRadius: 5,
		alignItems: "center",
	},
	modalYesButton: {
		flex: 1,
		marginHorizontal: 10,
		paddingVertical: 10,
		backgroundColor: "#FF715B",
		borderRadius: 5,
		alignItems: "center",
	},
	modalButtonText: {
		fontSize: 16,
		color: "#333",
		fontWeight: "bold",
	},
});
