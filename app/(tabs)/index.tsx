import { Text, View, Button } from "react-native";
import { Welcome } from "@/components/Welcome";

export default function Home() {
	return (
		<View
			style={{
				flex: 1,
				backgroundColor: "#505168",
			}}>
			<Welcome />
			<View
				style={{
					justifyContent: "center",
					alignItems: "center",
					marginVertical: 20,
					borderRadius: 60,
					overflow: "hidden",
				}}>
				<Button
					title="Welcome to SideQuest"
					color="#D9D9D9"
					onPress={() => {}}
				/>
			</View>
		</View>
	);
}
