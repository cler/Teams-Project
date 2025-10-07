import { getProjectsInWorkspaceQueryFn } from "@/lib/api"
import { AllProjectPayloadType } from "@/types/api.type"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

const useGetProjectInWorkspaceQuery = ({
    workspaceId,
    pageSize,
    pageNumber,
    skip = false
}:AllProjectPayloadType) => {
    const query = useQuery({
        queryKey: ["allprojects", workspaceId, pageNumber, pageSize],
        queryFn: () => getProjectsInWorkspaceQueryFn({
            workspaceId,
            pageSize,
            pageNumber,
            skip
        }),
        staleTime: Infinity,
        placeholderData: skip ? undefined : keepPreviousData,
        enabled: !skip
    })

    return query
}


export default useGetProjectInWorkspaceQuery