import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { supabase } from "@/utils/supabase";

type DbGroupRow = {
  id: number;
  name: string;
  group_owner: string;
  created_at: string;
};

export type Group = {
  id: number;
  name: string;
  ownerId: string;
  createdAt: string;
};

type GroupsContextType = {
  groups: Group[];
  loadGroups: () => Promise<void>;
  createGroup: (name: string) => Promise<Group | null>;
  removeGroup: (id: number) => Promise<void>;
};

const GroupsContext = createContext<GroupsContextType | undefined>(undefined);

export const GroupsProvider = ({ children }: { children: ReactNode }) => {
  const [groups, setGroups] = useState<Group[]>([]);

  const loadGroups = useCallback(async () => {
    const { data, error } = await supabase
      .from("groups")
      .select("id, name, group_owner, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading groups:", error);
      return;
    }

    const rows = (data ?? []) as DbGroupRow[];
    setGroups(
      rows.map((g) => ({
        id: g.id,
        name: g.name,
        ownerId: g.group_owner,
        createdAt: g.created_at,
      }))
    );
  }, []);

  const createGroup = useCallback(
    async (name: string) => {
      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError || !authData.user) {
        console.error("Error fetching user:", authError);
        return null;
      }
      const userId = authData.user.id;

      const { data, error } = await supabase
        .from("groups")
        .insert({ name, group_owner: userId })
        .select("id, name, group_owner, created_at")
        .single();

      if (error || !data) {
        console.error("Error creating group:", error);
        return null;
      }

      const g = data as DbGroupRow;
      const newGrp: Group = {
        id: g.id,
        name: g.name,
        ownerId: g.group_owner,
        createdAt: g.created_at,
      };

      setGroups((prev) => [newGrp, ...prev]);
      return newGrp;
    },
    []
  );

  const removeGroup = useCallback(async (id: number) => {
    const { error } = await supabase
      .from("groups")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Error removing group:", error);
      return;
    }

    setGroups((prev) => prev.filter((g) => g.id !== id));
  }, []);

  return (
    <GroupsContext.Provider
      value={{ groups, loadGroups, createGroup, removeGroup }}
    >
      {children}
    </GroupsContext.Provider>
  );
};

export const useGroups = () => {
  const ctx = useContext(GroupsContext);
  if (!ctx) throw new Error("useGroups must be used within GroupsProvider");
  return ctx;
};
