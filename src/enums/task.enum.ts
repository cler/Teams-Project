export enum TaskStatusEnum {
    BACKLOG = 'BACKLOG', // 积压任务
    TODO = 'TODO', // 待办任务
    IN_PROGRESS = 'IN_PROGRESS', // 进行中
    IN_REVIEW = 'IN_REVIEW', // 审核中
    DONE = 'DONE', // 已完成
}

export enum TaskPriorityEnum {
    LOW = 'LOW', // 低优先级
    MEDIUM = 'MEDIUM', // 中优先级
    HIGH = 'HIGH', // 高优先级
    URGENT = 'URGENT', // 紧急
}

export type TaskStatus = keyof typeof TaskStatusEnum;
export type TaskPriority = keyof typeof TaskPriorityEnum;
