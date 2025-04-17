export default () => ({
	expo: {
		name: "sidequest",
		slug: "sidequest",
		version: "1.0.0",
		orientation: "portrait",
		icon: "./assets/images/icon.png",
		scheme: "myapp",
		userInterfaceStyle: "automatic",
		newArchEnabled: true,
		ios: {
			supportsTablet: true,
			bundleIdentifier: "com.zack.dupree.sidequest",
		},
		android: {
			adaptiveIcon: {
				foregroundImage: "./assets/images/adaptive-icon.png",
				backgroundColor: "#ffffff",
			},
			package: "com.zack.dupree.sidequest",
		},
		web: {
			bundler: "metro",
			output: "static",
			favicon: "./assets/images/favicon.png",
		},
		plugins: [
			"expo-router",
			"expo-secure-store",
			[
				"expo-splash-screen",
				{
					image: "./assets/images/splash-icon.png",
					imageWidth: 200,
					resizeMode: "contain",
					backgroundColor: "#505168",
				},
			],
			[
				"@react-native-google-signin/google-signin",
				{
					iosUrlScheme:
						"com.googleusercontent.apps.558051461598-doao3uj9o2blh246gm5qvgurig2b2i7j",
				},
			],
		],
		experiments: {
			typedRoutes: true,
		},
	},
});
