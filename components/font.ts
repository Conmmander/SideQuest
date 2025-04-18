// font.ts
import * as Font from "expo-font";

export async function loadFonts() {
	await Font.loadAsync({
		KdamThmorPro: require("@/assets/fonts/KdamThmorPro-Regular.ttf"),
		JuliusSansOne: require("@/assets/fonts/JuliusSansOne-Regular.ttf"),
	});
}
