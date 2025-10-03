export enum TaskStatusEnum {
    BACKLOG = 'backlog', // 积压任务
    TODO = 'todo', // 待办任务
    IN_PROGRESS = 'in-progress', // 进行中
    IN_REVIEW = 'in-review', // 审核中
    DONE = 'done', // 已完成
}

export enum TaskPriorityEnum {
    LOW = 'low', // 低优先级
    MEDIUM = 'medium', // 中优先级
    HIGH = 'high', // 高优先级
    URGENT = 'urgent', // 紧急
}

export type TaskStatus = keyof typeof TaskStatusEnum;
export type TaskPriority = keyof typeof TaskPriorityEnum;
