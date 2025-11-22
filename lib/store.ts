import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Task } from '@/types';

interface AppState {
    tasks: Task[];
    addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
    toggleTask: (id: string) => void;
    deleteTask: (id: string) => void;
    updateTask: (id: string, updates: Partial<Task>) => void;
}

const initialTasks: Task[] = [
    {
        id: '1',
        title: 'Complete dashboard UI implementation',
        category: 'SAAS',
        priority: 'high',
        completed: false,
        createdAt: Date.now(),
    },
    {
        id: '2',
        title: 'Plan weekend trip to mountains',
        category: 'Trips',
        priority: 'medium',
        completed: false,
        createdAt: Date.now(),
    },
    {
        id: '3',
        title: 'Morning yoga session',
        category: 'Health',
        priority: 'high',
        completed: true,
        createdAt: Date.now(),
    },
    {
        id: '4',
        title: 'Read Next.js 15 documentation',
        category: 'Learning',
        priority: 'medium',
        completed: false,
        createdAt: Date.now(),
    },
    {
        id: '5',
        title: 'Update personal website',
        category: 'Personal',
        priority: 'low',
        completed: false,
        createdAt: Date.now(),
    },
];

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            tasks: initialTasks,
            addTask: (task) =>
                set((state) => ({
                    tasks: [
                        ...state.tasks,
                        {
                            ...task,
                            id: Math.random().toString(36).substr(2, 9),
                            createdAt: Date.now(),
                        },
                    ],
                })),
            toggleTask: (id) =>
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id ? { ...task, completed: !task.completed } : task
                    ),
                })),
            deleteTask: (id) =>
                set((state) => ({
                    tasks: state.tasks.filter((task) => task.id !== id),
                })),
            updateTask: (id, updates) =>
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id ? { ...task, ...updates } : task
                    ),
                })),
        }),
        {
            name: 'command-center-storage',
        }
    )
);
