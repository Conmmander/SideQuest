import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { useSession } from "@/context/SessionContext";
import { useRouter } from "expo-router";
import { useGroups } from "@/components/groupContext";
import { useFocusEffect } from "@react-navigation/native";

export default function NewGroupPage() {
    const { session } = useSession();
    const { addGroup } = useGroups();
    const router = useRouter();
    const [groupName, setGroupName ] = useState("");

    const handleCreate = () => {
		if (groupName.trim() !== "") {
			addGroup(groupName.trim());
			router.push("/(tabs)/groups");
		}
	};
    
    useFocusEffect(
		useCallback(() => {
			setGroupName(""); // clear input when screen is focused
		}, [])
    );

    return (
        <View style={styles.container}>
            {/* Cancel Button */}
            <TouchableOpacity
                style={styles.cancelBar}
                onPress={() => router.push("/(tabs)/groups")}>
                <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>   

            {/* Create a New Group Header */}
            <View style={styles.headerBorder}>
                <Text style={styles.headerText}>Create a New Group!</Text>
            </View>

            {/* Group Name Input */}
			<TextInput
				style={styles.input}
				placeholder="New Group Name..."
				placeholderTextColor="#aaa"
				value={groupName}
				onChangeText={setGroupName}
			/>

            {/* Create Button */}
            <TouchableOpacity
				style={styles.createButton}
				onPress={handleCreate}
			>
				<Text style={styles.buttonText}>Create</Text>
			</TouchableOpacity>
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

    cancelBar: {
        width: "110%",
        backgroundColor: "#E53935", // Red shade
        paddingVertical: 15,
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: 2,
    },

    buttonText: {
		color: "white",
        fontWeight: "bold",
        fontSize: 16,
        textTransform: "uppercase",
	},

    headerBorder: {
		backgroundColor: "white",
		borderRadius: 5,
		padding: 10,
		marginVertical: 10,
		elevation: 5, // Add shadow
        alignItems: "center",
	},

    headerText: {
		fontSize: 16,
		lineHeight: 24,
		color: "#505168",
	},

    input: {
        backgroundColor: "#fff",
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        color: "#000",
        marginHorizontal: 15,
        marginTop: 10,
    },

    createButton: {
        backgroundColor: "#4CAF50", // Green
        marginTop: 20,
        marginHorizontal: 15,
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: "center",
    },

});