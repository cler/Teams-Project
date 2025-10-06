import { createContext, useContext, useEffect } from "react";
import useWorkspaceId from "@/hooks/use-workspace-id";
import useAuth from "@/hooks/api/use-auth";
import { UserType } from "@/types/api.type";

// Define the context shape
type AuthContextType = {
  user: UserType
  error: unknown
  isLoading: boolean
  isFetched: boolean
  refetch: () => void
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  //const navigate = useNavigate();

  const {
    data,
    error,
    isLoading,
    isFetched,
    refetch
  } = useAuth();

  const user = data?.user as UserType;
  useEffect(() => {});

  return (
    <AuthContext.Provider
      value={{
        user,
        error,
        isLoading,
        isFetched,
        refetch
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useCurrentUserContext must be used within a AuthProvider");
  }
  return context;
};
