import API from "./axios-client";
import { AllMembersInWorkspaceResponseType, AllProjectPayloadType, AllProjectResponseType, AllTaskPayloadType, AllTaskResponseType, AllWorkspaceResponseType, AnalyticsResponseType, ChangeWorkspaceMemberRoleType, CreateProjectPayloadType, CreateTaskPayloadType, CreateWorkspaceResponseType, CreateWorkspaceType, CurrentUserResponseType, EditProjectPayloadType, EditTaskPayloadType, EditWorkspaceType, loginType, ProjectByIdPayloadType, ProjectResponseType, registerType, WorkspaceByIdResponseType } from "@/types/api.type";

export const loginMutationFn = async (data:loginType) => {
  const response = await API.post(`/auth/login`, data);
  return response.data;
};

export const registerMutationFn = async (data:registerType) => {
  const response = await API.post(`/auth/register`, data);
  return response.data;
};

export const logoutMutationFn = async () => {
  const response = await API.post(`/auth/logout`);
  return response.data;
};

export const getCurrentUserQueryFn =
  async (): Promise<CurrentUserResponseType> => {
    const response = await API.get(`/user/current`);
    return response.data;
  };

//********* WORKSPACE ****************
//************* */

export const createWorkspaceMutationFn = async (create:CreateWorkspaceType):Promise<CreateWorkspaceResponseType> => {
  const response = await API.post(`/workspace/create/new`, create);
  return response.data;
};

export const editWorkspaceMutationFn = async (payload: EditWorkspaceType) => {
  const { workspaceId, data } = payload;
  const response = await API.put(`/workspace/update/${workspaceId}`, data);
  return response.data;
};

export const getWorkspaceByIdQueryFn = async (workspaceId:string):Promise<WorkspaceByIdResponseType> => {
  const response = await API.get(`/workspace/${workspaceId}`);
  return response.data;
};

export const getAllWorkspacesUserIsMemberQueryFn = async ():Promise<AllWorkspaceResponseType> => {
  const response = await API.get(`/workspace/all`);
  return response.data;
};

export const getWorkspaceAnalyticsQueryFn = async (workspaceId:string):Promise<{
  analytics: {
    totalTasks: number;
    overdueTasks: number;
    completedTasks: number;
    inProgressTasks: number;
  }
}> => {
  const response = await API.get(`/workspace/analytics/${workspaceId}`);
  return response.data;
};

export const getMembersInWorkspaceQueryFn = async (workspaceId:string):Promise<AllMembersInWorkspaceResponseType> => {
  const response = await API.get(`/workspace/members/${workspaceId}`);
  return response.data;
};

export const changeWorkspaceMemberRoleMutationFn = async ({
  workspaceId,data
}:ChangeWorkspaceMemberRoleType) => {
  const response = await API.put(`/workspace/change/member/role/${workspaceId}`, data);
  return response.data;
};

export const deleteWorkspaceMutationFn = async (workspaceId:string):Promise<{
  message: string;
  currentWorkspace:string
}> => {
  const response = await API.delete(`/workspace/delete/${workspaceId}`);
  return response.data;
};

//*******MEMBER ****************

export const invitedUserJoinWorkspaceMutationFn = async (inviteCode:string) => {
  const response = await API.post(`/member/invite/workspace/${inviteCode}/join`);
  return response.data;
};

//********* */
//********* PROJECTS
export const createProjectMutationFn = async ({
  workspaceId,
  data
}:CreateProjectPayloadType):Promise<ProjectResponseType> => {
  const response = await API.post(`/project/workspace/${workspaceId}/create`, data);
  return response.data;
};

export const editProjectMutationFn = async ({
  workspaceId,
  projectId,
  data
}:EditProjectPayloadType):Promise<ProjectResponseType> => {
  const response = await API.put(`/project/${workspaceId}/workspace/${projectId}/update`, data);
  return response.data;
};

export const getProjectsInWorkspaceQueryFn = async ({
  workspaceId,
  pageSize,
  pageNumber,
}:AllProjectPayloadType):Promise<AllProjectResponseType> => {
  const response = await API.get(`/project/workspace/${workspaceId}/all?pageSize=${pageSize}&pageNumber=${pageNumber}`);
  return response.data;
};

export const getProjectByIdQueryFn = async (data:ProjectByIdPayloadType):Promise<ProjectResponseType> => {
  const { workspaceId, projectId } = data;
  const response = await API.get(`/project/${workspaceId}/workspace/${projectId}`);
  return response.data;
};

export const getProjectAnalyticsQueryFn = async ({
  workspaceId,
  projectId,
}: ProjectByIdPayloadType): Promise<AnalyticsResponseType> => {
  const response = await API.get(
    `/project/${workspaceId}/workspace/${projectId}/analytics`
  );
  return response.data;
};

export const deleteProjectMutationFn = async ({
  workspaceId,
  projectId,
}: ProjectByIdPayloadType): Promise<{
  message: string;
}> => {
  const response = await API.delete(
    `/project/${workspaceId}/workspace/${projectId}/delete`
  );
  return response.data;
};

//*******TASKS ********************************
//************************* */

export const createTaskMutationFn = async ({
  workspaceId,
  projectId,
  data
}:CreateTaskPayloadType) => {
  const response = await API.post(
    `/task/project/${workspaceId}/workspace/${projectId}/create`,
    data
  );
  return response.data;
};

export const editTaskMutationFn = async ({
  taskId,
  projectId,
  workspaceId,
  data,
}: EditTaskPayloadType): Promise<{message: string;}> => {
  const response = await API.put(
    `/task/${taskId}/project/${projectId}/workspace/${workspaceId}/update/`,
    data
  );
  return response.data;
};

export const getAllTasksQueryFn = async ({
  workspaceId,
  keyword,
  projectId,
  assignedTo,
  priority,
  status,
  dueDate,
  pageNumber,
  pageSize,
}: AllTaskPayloadType): Promise<AllTaskResponseType> => {
  const baseUrl = `/task/workspace/${workspaceId}/all`;

  const queryParams = new URLSearchParams();
  if (keyword) queryParams.append("keyword", keyword);
  if (projectId) queryParams.append("projectId", projectId);
  if (assignedTo) queryParams.append("assignedTo", assignedTo);
  if (priority) queryParams.append("priority", priority);
  if (status) queryParams.append("status", status);
  if (dueDate) queryParams.append("dueDate", dueDate);
  if (pageNumber) queryParams.append("pageNumber", pageNumber?.toString());
  if (pageSize) queryParams.append("pageSize", pageSize?.toString());

  const url = queryParams.toString() ? `${baseUrl}?${queryParams}` : baseUrl;
  const response = await API.get(url);
  return response.data;
};

export const deleteTaskMutationFn = async ({
  workspaceId,
  taskId,
}: {
  workspaceId: string;
  taskId: string;
}): Promise<{
  message: string;
}> => {
  const response = await API.delete(
    `task/${taskId}/workspace/${workspaceId}/delete`
  );
  return response.data;
};
