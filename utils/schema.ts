export type Json =
	| string
	| number
	| boolean
	| null
	| { [key: string]: Json | undefined }
	| Json[];

export type Database = {
	graphql_public: {
		Tables: {
			[_ in never]: never;
		};
		Views: {
			[_ in never]: never;
		};
		Functions: {
			graphql: {
				Args: {
					operationName?: string;
					query?: string;
					variables?: Json;
					extensions?: Json;
				};
				Returns: Json;
			};
		};
		Enums: {
			[_ in never]: never;
		};
		CompositeTypes: {
			[_ in never]: never;
		};
	};
	public: {
		Tables: {
			assigned_quests: {
				Row: {
					assigned_at: string;
					id: number;
					quest_id: number;
					user_id: string;
				};
				Insert: {
					assigned_at?: string;
					id?: number;
					quest_id: number;
					user_id?: string;
				};
				Update: {
					assigned_at?: string;
					id?: number;
					quest_id?: number;
					user_id?: string;
				};
				Relationships: [
					{
						foreignKeyName: "assigned_quests_quest_id_fkey";
						columns: ["quest_id"];
						isOneToOne: false;
						referencedRelation: "quests";
						referencedColumns: ["id"];
					},
					{
						foreignKeyName: "assigned_quests_user_id_fkey";
						columns: ["user_id"];
						isOneToOne: false;
						referencedRelation: "profiles";
						referencedColumns: ["id"];
					},
				];
			};
			completed_quests: {
				Row: {
					assigned_at: string;
					completed_at: string;
					id: number;
					quest_id: number;
					user_id: string;
				};
				Insert: {
					assigned_at: string;
					completed_at?: string;
					id?: number;
					quest_id: number;
					user_id?: string;
				};
				Update: {
					assigned_at?: string;
					completed_at?: string;
					id?: number;
					quest_id?: number;
					user_id?: string;
				};
				Relationships: [
					{
						foreignKeyName: "completed_quests_quest_id_fkey";
						columns: ["quest_id"];
						isOneToOne: false;
						referencedRelation: "quests";
						referencedColumns: ["id"];
					},
					{
						foreignKeyName: "completed_quests_user_id_fkey";
						columns: ["user_id"];
						isOneToOne: false;
						referencedRelation: "profiles";
						referencedColumns: ["id"];
					},
				];
			};
			group_users: {
				Row: {
					id: number;
					joined_at: string;
					user_id: string;
				};
				Insert: {
					id: number;
					joined_at?: string;
					user_id?: string;
				};
				Update: {
					id?: number;
					joined_at?: string;
					user_id?: string;
				};
				Relationships: [
					{
						foreignKeyName: "group_users_id_fkey";
						columns: ["id"];
						isOneToOne: false;
						referencedRelation: "groups";
						referencedColumns: ["id"];
					},
					{
						foreignKeyName: "group_users_user_id_fkey";
						columns: ["user_id"];
						isOneToOne: false;
						referencedRelation: "profiles";
						referencedColumns: ["id"];
					},
				];
			};
			groups: {
				Row: {
					created_at: string;
					group_owner: string | null;
					id: number;
					name: string;
				};
				Insert: {
					created_at?: string;
					group_owner?: string | null;
					id?: number;
					name: string;
				};
				Update: {
					created_at?: string;
					group_owner?: string | null;
					id?: number;
					name?: string;
				};
				Relationships: [
					{
						foreignKeyName: "groups_group_owner_fkey";
						columns: ["group_owner"];
						isOneToOne: false;
						referencedRelation: "profiles";
						referencedColumns: ["id"];
					},
				];
			};
			profiles: {
				Row: {
					created_at: string;
					dob: string | null;
					id: string;
					onboard_status: boolean;
					username: string | null;
				};
				Insert: {
					created_at?: string;
					dob?: string | null;
					id?: string;
					onboard_status?: boolean;
					username?: string | null;
				};
				Update: {
					created_at?: string;
					dob?: string | null;
					id?: string;
					onboard_status?: boolean;
					username?: string | null;
				};
				Relationships: [];
			};
			quests: {
				Row: {
					created_at: string;
					description: string;
					group: number;
					id: number;
					name: string;
					rarity: number;
					score: number;
					type: Database["public"]["Enums"]["Quest Type"];
				};
				Insert: {
					created_at?: string;
					description: string;
					group?: number;
					id?: number;
					name: string;
					rarity?: number;
					score?: number;
					type: Database["public"]["Enums"]["Quest Type"];
				};
				Update: {
					created_at?: string;
					description?: string;
					group?: number;
					id?: number;
					name?: string;
					rarity?: number;
					score?: number;
					type?: Database["public"]["Enums"]["Quest Type"];
				};
				Relationships: [
					{
						foreignKeyName: "quests_group_fkey";
						columns: ["group"];
						isOneToOne: false;
						referencedRelation: "groups";
						referencedColumns: ["id"];
					},
				];
			};
		};
		Views: {
			[_ in never]: never;
		};
		Functions: {
			[_ in never]: never;
		};
		Enums: {
			"Quest Type": "Easy" | "Medium" | "Hard";
		};
		CompositeTypes: {
			[_ in never]: never;
		};
	};
};

type DefaultSchema = Database[Extract<keyof Database, "public">];

export type Tables<
	DefaultSchemaTableNameOrOptions extends
		| keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
		| { schema: keyof Database },
	TableName extends DefaultSchemaTableNameOrOptions extends {
		schema: keyof Database;
	}
		? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
				Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
		: never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
	? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
			Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
			Row: infer R;
		}
		? R
		: never
	: DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
				DefaultSchema["Views"])
		? (DefaultSchema["Tables"] &
				DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
				Row: infer R;
			}
			? R
			: never
		: never;

export type TablesInsert<
	DefaultSchemaTableNameOrOptions extends
		| keyof DefaultSchema["Tables"]
		| { schema: keyof Database },
	TableName extends DefaultSchemaTableNameOrOptions extends {
		schema: keyof Database;
	}
		? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
		: never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
	? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
			Insert: infer I;
		}
		? I
		: never
	: DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
		? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
				Insert: infer I;
			}
			? I
			: never
		: never;

export type TablesUpdate<
	DefaultSchemaTableNameOrOptions extends
		| keyof DefaultSchema["Tables"]
		| { schema: keyof Database },
	TableName extends DefaultSchemaTableNameOrOptions extends {
		schema: keyof Database;
	}
		? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
		: never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
	? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
			Update: infer U;
		}
		? U
		: never
	: DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
		? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
				Update: infer U;
			}
			? U
			: never
		: never;

export type Enums<
	DefaultSchemaEnumNameOrOptions extends
		| keyof DefaultSchema["Enums"]
		| { schema: keyof Database },
	EnumName extends DefaultSchemaEnumNameOrOptions extends {
		schema: keyof Database;
	}
		? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
		: never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
	? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
	: DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
		? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
		: never;

export type CompositeTypes<
	PublicCompositeTypeNameOrOptions extends
		| keyof DefaultSchema["CompositeTypes"]
		| { schema: keyof Database },
	CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
		schema: keyof Database;
	}
		? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
		: never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
	? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
	: PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
		? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
		: never;

export const Constants = {
	graphql_public: {
		Enums: {},
	},
	public: {
		Enums: {
			"Quest Type": ["Easy", "Medium", "Hard"],
		},
	},
} as const;
