import { StyleSheet } from "react-native";

export const leaderboardStyles = StyleSheet.create({
	container: {
		borderColor: "rgba(0, 0, 0, 1)",
		borderStyle: "solid",
		borderWidth: 1,
		marginLeft: "auto",
		marginRight: "auto",
		maxWidth: 480,
		width: "100%",
		paddingBottom: 19,
		overflow: "hidden",
		color: "rgba(80, 81, 104, 1)",
		fontWeight: "400",
	},
	listContent: {
		paddingTop: 5,
	},
	entryContainer: {
		borderRadius: 4,
		display: "flex",
		flexDirection: "row",
		marginTop: 5,
		paddingLeft: 7,
		paddingRight: 76,
		paddingTop: 5,
		paddingBottom: 5,
		gap: 8,
		alignItems: "flex-start",
		justifyContent: "flex-start",
	},
	topPlayerContainer: {
		width: 380,
		maxWidth: "100%",
		gap: 20,
		justifyContent: "space-between",
		paddingTop: 2,
		paddingBottom: 2,
	},
	rankContainer: {
		display: "flex",
		marginTop: 4,
		flexDirection: "column",
		alignItems: "stretch",
	},
	rankTextContainer: {
		marginBottom: 2,
	},
	rankLabel: {
		fontSize: 10,
		fontFamily: "Kdam Thmor, -apple-system, Roboto, Helvetica, sans-serif",
	},
	rankNumberContainer: {},
	rankNumber: {
		fontSize: 36,
		fontFamily: "Julius Sans One, -apple-system, Roboto, Helvetica, sans-serif",
	},
	userInfoContainer: {
		display: "flex",
		flexDirection: "column",
		alignItems: "stretch",
	},
	usernameContainer: {
		marginBottom: 2,
	},
	username: {
		fontSize: 20,
		fontFamily: "Kdam Thmor Pro, -apple-system, Roboto, Helvetica, sans-serif",
	},
	scoreContainer: {},
	score: {
		fontSize: 36,
		fontFamily: "Kdam Thmor, -apple-system, Roboto, Helvetica, sans-serif",
	},
});
