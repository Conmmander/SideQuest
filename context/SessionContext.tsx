// context/SessionContext.tsx
import {
	createContext,
	useContext,
	useState,
	useEffect,
	ReactNode,
} from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "../utils/supabase"; // Import your Supabase client

interface SessionContextType {
	session: Session | null;
}

const SessionContext = createContext<SessionContextType | null>(null);

interface SessionProviderProps {
	children: ReactNode;
}

export const SessionProvider = ({ children }: SessionProviderProps) => {
	const [session, setSession] = useState<Session | null>(null);

	useEffect(() => {
		supabase.auth.getSession().then(({ data: { session } }) => {
			setSession(session);
		});

		const { data: authListener } = supabase.auth.onAuthStateChange(
			(_event, session) => {
				setSession(session);
			},
		);

		return () => {
			authListener.subscription.unsubscribe();
		};
	}, []);

	return (
		<SessionContext.Provider value={{ session }}>
			{children}
		</SessionContext.Provider>
	);
};

export const useSession = (): SessionContextType => {
	const context = useContext(SessionContext);
	if (!context)
		throw new Error("useSession must be used within a SessionProvider");
	return context;
};
