import { Text, View, Button } from "react-native";

export default function Navbar() {
	return (
		<View
			style={{
				flex: 1,
				justifyContent: "center",
				alignItems: "center",
			}}>
			<Button title={"Fancy Title"}></Button>
			<Text>Edit app/index.tsx to edit this screen.</Text>
		</View>
	);
}
