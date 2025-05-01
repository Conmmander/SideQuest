import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from "react-native";
import { useSession } from "@/context/SessionContext";
import { useRouter } from "expo-router";
import { useGroups } from "@/components/groupContext";
import { useFocusEffect } from "@react-navigation/native";

export default function NewGroupPage() {
	const { session } = useSession();
	const { createGroup } = useGroups();
	const router = useRouter();
	const [groupName, setGroupName] = useState("");

	useFocusEffect(
    useCallback(() => {
    	setGroupName(""); // clear input on focus
    }, [])
	);

	const handleCreate = async () => {
    const name = groupName.trim();
    if (!name) return;

    const newGroup = await createGroup(name);
    if (!newGroup) {
    	Alert.alert("Error", "Could not create group. Please try again.");
    	return;
    }

    router.replace({
		pathname: '/(tabs)/groups',
		params: { id: newGroup.id.toString() },
    });
	};

	return (
    <View style={styles.container}>
    	<TouchableOpacity
        style={styles.cancelBar}
        onPress={() => router.push("/(tabs)/groups")}>
        <Text style={styles.buttonText}>Cancel</Text>
    	</TouchableOpacity>

		<View style={styles.headerBorder}>
        	<Text style={styles.headerText}>Create a New Group!</Text>
		</View>

		<TextInput
    		style={styles.input}
        	placeholder="New Group Name..."
        	placeholderTextColor="#aaa"
       		value={groupName}
        	onChangeText={setGroupName}/>

    		<TouchableOpacity style={styles.createButton} onPress={handleCreate}>
        		<Text style={styles.buttonText}>Create</Text>
    		</TouchableOpacity>
    </View>
	);
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#505168",
        paddingTop: 60, 
        paddingHorizontal: 15,
    },

    cancelBar: {
        width: "110%",
        backgroundColor: "#FF715B", 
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
		elevation: 5,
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
        backgroundColor: "#1EA896",
        marginTop: 20,
        marginHorizontal: 15,
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: "center",
    },

});