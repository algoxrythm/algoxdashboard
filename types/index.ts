export type TaskCategory = 'SAAS' | 'Trips' | 'Health' | 'Learning' | 'Personal';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
    id: string;
    title: string;
    category: TaskCategory;
    priority: TaskPriority;
    completed: boolean;
    createdAt: number;
}

export interface ProductivityData {
    name: string;
    value: number;
    color: string;
}
