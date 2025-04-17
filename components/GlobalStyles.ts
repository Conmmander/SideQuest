import { Platform, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const useGlobalStyles = () => {
	const insets = useSafeAreaInsets();

	return StyleSheet.create({
		container: {
			flex: 1,
			backgroundColor: "#505168",
			paddingHorizontal: 20,
			paddingTop: Platform.OS === "ios" ? insets.top + 15 : 20,
			gap: 20,
		},
		centeredVStack: {
			justifyContent: "center",
			alignItems: "center",
			gap: 10,
			width: "100%",
		},
		heading: {
			fontSize: 40,
			fontWeight: "bold",
			color: "#FFFFFF",
		},
		subheading: {
			fontSize: 30,
			color: "#FFFFFF",
		},
		bodyText: {
			fontSize: 22,
			color: "#FFFFFF",
		},
		squareButton: {
			backgroundColor: "#D9D9D9", // Example color
			borderRadius: 10,
			width: 40,
			height: 40,
			justifyContent: "center",
			alignItems: "center",
		},
		wideButton: {
			backgroundColor: "#D9D9D9", // Example color
			borderRadius: 10,
			width: "100%",
			height: 40,
			justifyContent: "center",
			alignItems: "center",
		},
		imageBackground: {
			width: "100%",
			height: "100%",
		},
	});
};
