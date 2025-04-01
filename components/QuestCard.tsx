import React from "react";
import { Text, View, StyleSheet, Image, ColorSchemeName } from "react-native";

export function QuestCard(type: string) {
	if (type == "easy") {
		return (
			<View style={styles.questCard}>
				<View style={styles.questHeaderEasy}>
					<Text style={styles.questName}>QUEST NAME</Text>
				</View>
				<Text style={styles.questDescription}>
					At 7am or earlier, begin a run totaling 4 miles at a minimum. Pace /
					time doesn't influence quest completion
				</Text>
			</View>
		);
	} else if (type == "medium") {
		return (
			<View style={styles.questCard}>
				<View style={styles.questHeaderMedium}>
					<Text style={styles.questName}>QUEST NAME</Text>
				</View>
				<Text style={styles.questDescription}>
					At 7am or earlier, begin a run totaling 4 miles at a minimum. Pace /
					time doesn't influence quest completion
				</Text>
			</View>
		);
	} else if (type == "hard") {
		return (
			<View style={styles.questCard}>
				<View style={styles.questHeaderHard}>
					<Text style={styles.questName}>QUEST NAME</Text>
				</View>
				<Text style={styles.questDescription}>
					At 7am or earlier, begin a run totaling 4 miles at a minimum. Pace /
					time doesn't influence quest completion
				</Text>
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
		borderRadius: 15,
		padding: 20,
		marginVertical: 30,
		elevation: 5, // Add shadow
	},
	questHeaderHard: {
		backgroundColor: "#FF8A65", // Example color
		padding: 10,
		borderRadius: 8,
		marginBottom: 10,
	},
	questHeaderMedium: {
		backgroundColor: "#DEB841", // Example color
		padding: 10,
		borderRadius: 8,
		marginBottom: 10,
	},
	questHeaderEasy: {
		backgroundColor: "#1EA896", // Example color
		padding: 10,
		borderRadius: 8,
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
});
