import React from "react";
import { View, Text } from "react-native";
import { useSession } from "@/context/SessionContext";
import { StyleSheet } from "react-native";
import { GlobalStyles } from "@/components/GlobalStyles";

export default function onboard() {
	const { session } = useSession();
	return (
		<View style={GlobalStyles.container}>
			<Text style={GlobalStyles.heading}>Welcome to SideQuest.</Text>
			<Text style={GlobalStyles.subheading}>
				Looks like this is your first time using SideQuest.
			</Text>
			<Text style={GlobalStyles.subheading}>Let's get started.</Text>
			<Text>Test</Text>
			<Text>Test</Text>
		</View>
	);
}

const localStyles = StyleSheet.create({});
