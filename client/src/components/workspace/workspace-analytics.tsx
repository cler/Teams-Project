import { useAuthContext } from "@/context/auth-provider";
import AnalyticsCard from "./common/analytics-card";
import { getWorkspaceAnalyticsQueryFn } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

const WorkspaceAnalytics = () => {

  const {workspace} = useAuthContext()

  const {data, isLoading} = useQuery({
    queryKey: ["workspace-analytics", workspace?._id],
    queryFn: () => getWorkspaceAnalyticsQueryFn(workspace?._id),
    enabled: !!workspace?._id,
    staleTime: 0
  })

  const analytics = data?.analytics 

  const workspaceList = [
    {
      id: "total-task",
      title: "Total Task",
      value: analytics?.totalTasks || 0,
    },
    {
      id: "overdue-task",
      title: "Overdue Task",
      value: analytics?.overdueTasks || 0,
    },
    {
      id: "completed-task",
      title: "Completed Task",
      value: analytics?.completedTasks || 0,
    },
    {
      id: "in-progress-task",
      title: "In Progress Task",
      value: analytics?.inProgressTasks || 0,
    }
  ];

  return (
    <div className="grid gap-4 md:gap-5 lg:grid-cols-2 xl:grid-cols-4">
      {workspaceList?.map((v) => (
        <AnalyticsCard
          key={v.id}
          isLoading={isLoading}
          title={v.title}
          value={v.value}
        />
      ))}
    </div>
  );
};

export default WorkspaceAnalytics;
