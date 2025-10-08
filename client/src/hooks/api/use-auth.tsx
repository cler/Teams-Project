import { getCurrentUserQueryFn } from "@/lib/api";
import { isAuthRoute } from "@/routes/common/routePaths";
import { useQuery } from "@tanstack/react-query";

const useAuth = () => {
  const _isAuthRoute = isAuthRoute(location.pathname)
  const query = useQuery({
    queryKey: ["authUser"],
    queryFn: getCurrentUserQueryFn,
    staleTime: 0,
    retry: 2,
    enabled: !_isAuthRoute,
  });
  return query;
};

export default useAuth;
