import React from "react";
import { Text, View, StyleSheet } from "react-native";

export function QuestCard({
	type,
	name,
	description,
	date,
}: {
	type: string;
	name: string;
	description: string;
	date: string;
}): JSX.Element | null {
	type = type.toLowerCase();
	if (type == "easy") {
		return (
			<View style={styles.questCard}>
				<View style={styles.questHeaderEasy}>
					<Text style={styles.questName}>{name.toUpperCase()}</Text>
				</View>
				<View style={{ padding: 5 }}>
					<Text style={styles.questDescription}>{description}</Text>
					<Text style={styles.questDate}>{date}</Text>
				</View>
			</View>
		);
	} else if (type == "medium") {
		return (
			<View style={styles.questCard}>
				<View style={styles.questHeaderMedium}>
					<Text style={styles.questName}>{name.toUpperCase()}</Text>
				</View>
				<View style={{ padding: 5 }}>
					<Text style={styles.questDescription}>{description}</Text>
					<Text style={styles.questDate}>{date}</Text>
				</View>
			</View>
		);
	} else if (type == "hard") {
		return (
			<View style={styles.questCard}>
				<View style={styles.questHeaderHard}>
					<Text style={styles.questName}>{name.toUpperCase()}</Text>
				</View>
				<View style={{ padding: 5 }}>
					<Text style={styles.questDescription}>{description}</Text>
					<Text style={styles.questDate}>{date}</Text>
				</View>
			</View>
		);
	} else {
		console.log("Invalid quest type");
		return null;
	}
}

const styles = StyleSheet.create({
	questCard: {
		backgroundColor: "white",
		borderRadius: 20,
		padding: 0,
		paddingBottom: 20,
		marginVertical: 30,
		elevation: 5, // Add shadow
	},
	questHeaderHard: {
		backgroundColor: "#FF8A65", // Example color
		padding: 10,
		borderRadius: 20,
		borderBottomLeftRadius: 0,
		borderBottomRightRadius: 0,
		marginBottom: 10,
	},
	questHeaderMedium: {
		backgroundColor: "#DEB841", // Example color
		padding: 10,
		borderRadius: 20,
		borderBottomLeftRadius: 0,
		borderBottomRightRadius: 0,
		marginBottom: 10,
	},
	questHeaderEasy: {
		backgroundColor: "#1EA896", // Example color
		padding: 10,
		borderRadius: 20,
		borderBottomLeftRadius: 0,
		borderBottomRightRadius: 0,
		marginBottom: 10,
	},
	questName: {
		color: "white",
		fontSize: 16,
		fontWeight: "bold",
		textAlign: "center",
	},
	questDescription: {
		fontSize: 16,
		lineHeight: 24,
		color: "#505168",
	},
	questDate: {
		fontSize: 12,
		lineHeight: 24,
		fontWeight: "bold",
		color: "#505168",
	},
});
