import { v4 as uuidv4 } from 'uuid';

export const generateInviteCode = (): string => {
    return uuidv4().replace(/-/g, '').slice(0, 8);
};

export const generateTaskCode = (): string => {
    return 'TASK-' + uuidv4().replace(/-/g, '').slice(0, 3).toUpperCase();
}