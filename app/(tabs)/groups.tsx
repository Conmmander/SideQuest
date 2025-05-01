import React, { useCallback, useState } from "react";
import { Text, View, StyleSheet, FlatList, TouchableOpacity, Modal, Pressable } from "react-native";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { useGroups, Group } from "@/components/groupContext";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { useGlobalStyles } from "@/components/GlobalStyles";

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
      		<IconSymbol name="person.fill" size={20} weight="bold" color="#9C27B0"/>
      		<Text style={styles.memberCount}>0</Text>
    	</View>

    	<View style={styles.rankContainer}>
      		<Text style={styles.rankLabel}>Rank</Text>
      		<Text style={styles.rankNumber}>#–</Text>
   		</View>
  	</View>
);

export default function GroupsScreen() {
	const { groups, loadGroups, removeGroup } = useGroups();
  	const router = useRouter();
  	const globalStyles = useGlobalStyles();

  	const [modalVisible, setModalVisible] = useState(false);
  	const [groupToRemove, setGroupToRemove] = useState<number | null>(null);

  	useFocusEffect(
    useCallback(() => {
    	loadGroups();
    }, [loadGroups])
  	);

  	const handleRemoveGroup = async () => {
    	if (groupToRemove != null) {
    		await removeGroup(groupToRemove);
      		setModalVisible(false);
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
        		data={groups}
        		keyExtractor={(g) => g.id.toString()}
        		renderItem={({ item }) => (
          			<GroupItem
            			item={item}
            			onPressRemove={(id) => {
              				setGroupToRemove(id);
              				setModalVisible(true);
            			}}
					/>
        		)}
        		style={styles.list}
      		/>

      		<Modal
        		animationType="fade"
        		transparent
        		visible={modalVisible}
       			onRequestClose={() => setModalVisible(false)}>
        			<View style={styles.modalOverlay}>
          				<View style={styles.modalContent}>
            				<Text style={styles.modalText}>Do you want to leave the group?</Text>
            <View style={styles.modalButtons}>
              <Pressable style={styles.modalYesButton} onPress={handleRemoveGroup}>
                <Text style={styles.modalButtonText}>Yes</Text>
              </Pressable>
              <Pressable
                style={styles.modalNoButton}
                onPress={() => setModalVisible(false)}
              >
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