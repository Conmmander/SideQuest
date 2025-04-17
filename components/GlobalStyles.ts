import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const useGlobalStyles = () => {
	const insets = useSafeAreaInsets();

	return StyleSheet.create({
		container: {
			flex: 1,
			backgroundColor: "#505168",
			gap: 20,
			paddingHorizontal: 20,
			paddingTop: insets.top,
			paddingBottom: insets.bottom,
		},
		heading: {
			fontSize: 50,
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
	});
};
