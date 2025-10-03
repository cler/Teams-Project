export enum RoleEnum {
    OWNER = 'owner', // 拥有者
    ADMIN = 'admin', // 管理员
    MEMBER = 'member', // 成员
    GUEST = 'guest', // 访客
}

export enum Permissions {
  // 工作区管理
  CREATE_WORKSPACE = "CREATE_WORKSPACE",
  DELETE_WORKSPACE = "DELETE_WORKSPACE",
  EDIT_WORKSPACE = "EDIT_WORKSPACE",
  MANAGE_WORKSPACE_SETTINGS = "MANAGE_WORKSPACE_SETTINGS",
  // 工作区成员管理
  ADD_MEMBER = "ADD_MEMBER",
  CHANGE_MEMBER_ROLE = "CHANGE_MEMBER_ROLE",
  REMOVE_MEMBER = "REMOVE_MEMBER",
  // 项目管理
  CREATE_PROJECT = "CREATE_PROJECT",
  EDIT_PROJECT = "EDIT_PROJECT",
  DELETE_PROJECT = "DELETE_PROJECT",
  // 任务管理
  CREATE_TASK = "CREATE_TASK",
  EDIT_TASK = "EDIT_TASK",
  DELETE_TASK = "DELETE_TASK",
  ASSIGN_TASK = "ASSIGN_TASK",
  CHANGE_TASK_STATUS = "CHANGE_TASK_STATUS",

  VIEW_ONLY = "VIEW_ONLY",
};

export type RoleType = keyof typeof RoleEnum;
export type PermissionType = keyof typeof Permissions;