import { createContext, useContext, useEffect } from "react";
import useWorkspaceId from "@/hooks/use-workspace-id";
import useAuth from "@/hooks/api/use-auth";
import { UserType, WorkspaceType, WorkspaceWithMembersType } from "@/types/api.type";
import useGetWorkspaceQuery from "@/hooks/api/use-get-workspace";
import { useNavigate } from "react-router-dom";
import usePermissions from "@/hooks/use-permissions";
import { PermissionType } from "@/constant";

// Define the context shape
type AuthContextType = {
  user: UserType
  error: unknown
  isLoading: boolean
  isFetched: boolean
  workspace: WorkspaceWithMembersType,
  hasPermission: (permission:PermissionType) => boolean
  isLoadingWorkspace: boolean
  isFetchedWorkspace: boolean
  errorWorkspace: unknown
  refetchWorkspace: () => void
  refetch: () => void
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {

  const {
    data,
    error,
    isLoading,
    isFetched,
    refetch
  } = useAuth();
  const navigate = useNavigate();
  const workspaceId = useWorkspaceId();
  const {
    data:workspaceData,
    isLoading:isLoadingWorkspace,
    isFetched:isFetchedWorkspace,
    error:errorWorkspace,
    refetch:refetchWorkspace
  } = useGetWorkspaceQuery(workspaceId);

  const workspace = workspaceData?.workspace;

  const user = data?.user as UserType;
  useEffect(() => {
    if (errorWorkspace) {
      if (errorWorkspace?.errorCode === "ACCESS_UNAUTHORIZED") {
        navigate("/"); // Redirect if the user is not a member of the workspace
      }
    }
  }, [navigate, errorWorkspace]);

  const permissions = usePermissions(user,workspace)
  
  const hasPermission = (permission:PermissionType) => {
    return permissions.includes(permission)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        error,
        isLoading,
        isFetched,
        refetch,
        workspace,
        hasPermission,
        isLoadingWorkspace,
        isFetchedWorkspace,
        errorWorkspace,
        refetchWorkspace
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
