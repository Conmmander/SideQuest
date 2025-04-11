import React, { createContext, useContext, useState } from "react";

type Group = {
    groupName: string;
    memberCount: number;
    rank: number;
};

type GroupsContextType = {
    groups: Group[];
    addGroup: (groupName: string) => void;
};

const GroupsContext = createContext<GroupsContextType | undefined>(undefined);

export const GroupsProvider = ({ children }: { children: React.ReactNode }) => {
    const [groups, setGroups] = useState<Group[]>([
        
    ]);

    const addGroup = (groupName: string) => {
        const newGroup: Group = {
            groupName,
            memberCount: 1,
            rank: 1,
        };
        setGroups((prev) => [...prev, newGroup]);
    };

    return (
        <GroupsContext.Provider value={{ groups, addGroup }}>
            {children}
        </GroupsContext.Provider>
    );
};

export const useGroups = () => {
    const context = useContext(GroupsContext);
    if (!context) {
        throw new Error("useGroups must be used within a GroupsProvider");
    }
    return context;
};