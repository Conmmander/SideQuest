import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import asserts from "assert";

asserts(
	process.env.EXPO_PUBLIC_SUPABASE_URL,
	"EXPO_PUBLIC_SUPABASE_URL is required",
);
asserts(
	process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
	"EXPO_PUBLIC_SUPABASE_ANON_KEY is required",
);

export const supabase = createClient(
	process.env.EXPO_PUBLIC_SUPABASE_URL,
	process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
	{
		auth: {
			storage: AsyncStorage,
			autoRefreshToken: true,
			persistSession: true,
			detectSessionInUrl: false,
		},
	},
);
