import React, { useCallback, useState } from "react";
import {
	Text,
	View,
	StyleSheet,
	FlatList,
	TouchableOpacity,
	Alert,
} from "react-native";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { useGroups, Group } from "@/components/groupContext";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { useGlobalStyles } from "@/components/GlobalStyles";
import { useSession } from "@/context/SessionContext";

const createTwoButtonAlert = (
	title: string,
	subtitle: string,
	onConfirm: () => void,
) => {
	Alert.alert(title, subtitle, [
		{
			text: "Cancel",
			onPress: () => console.log("Cancel Pressed"),
			style: "cancel",
		},
		{
			text: "Continue",
			style: "destructive",
			onPress: () => {
				console.log("Confirmed");
				onConfirm(); // callback
			},
		},
	]);
};

const GroupItem = ({
	item,
	onPressRemove,
}: {
	item: Group;
	onPressRemove: (id: number) => void;
}) => (
	<View style={styles.listItem}>
		<TouchableOpacity
			onPress={() => onPressRemove(item.id)}
			style={styles.removeButton}>
			<Text style={styles.removeButtonText}>×</Text>
		</TouchableOpacity>

		<View style={styles.middleSection}>
			<Text style={styles.groupName}>{item.name}</Text>
		</View>

		<View style={styles.memberInfo}>
			<IconSymbol name="person.fill" size={20} weight="bold" color="#9C27B0" />
			<Text style={styles.memberCount}>0</Text>
		</View>

		<View style={styles.rankContainer}>
			<Text style={styles.rankLabel}>Rank</Text>
			<Text style={styles.rankNumber}>#–</Text>
		</View>
	</View>
);

export default function GroupsScreen() {
	const { session } = useSession();
	const { groups, loadGroups, removeGroup } = useGroups();
	const router = useRouter();
	const globalStyles = useGlobalStyles();

	const [groupToRemove, setGroupToRemove] = useState<number | null>(null);

	useFocusEffect(
		useCallback(() => {
			loadGroups();
		}, [loadGroups]),
	);

	const handleRemoveGroup = async () => {
		if (groupToRemove != null) {
			await removeGroup(groupToRemove);
			setGroupToRemove(null);
		}
	};

	return (
		<View style={globalStyles.container}>
			{/* + button */}
			<TouchableOpacity
				style={styles.plusButton}
				onPress={() => router.push("/(tabs)/newGroup")}>
				<Text style={styles.plusButtonText}>+</Text>
			</TouchableOpacity>

			<FlatList<Group>
				data={groups.filter((group) => group.ownerId === session?.user.id)}
				keyExtractor={(g) => g.id.toString()}
				renderItem={({ item }) => (
					<GroupItem
						item={item}
						onPressRemove={(id) => {
							createTwoButtonAlert(
								"Leave Group",
								"This action cannot be undone. If you own the group it will transfer ownership to the next member. Are you sure you want to leave?",
								() => {
									setGroupToRemove(id);
									handleRemoveGroup();
								},
							);
						}}
					/>
				)}
				style={styles.list}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	plusButton: {
		position: "absolute",
		top: 20,
		left: 20,
		backgroundColor: "#D9D9D9",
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
		marginTop: 60,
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
});
