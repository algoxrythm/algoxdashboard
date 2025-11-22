'use client';

import { Task, TaskCategory } from '@/types';
import { useStore } from '@/lib/store';
import { Trash2, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const categoryColors: Record<TaskCategory, { bg: string; text: string }> = {
    SAAS: { bg: 'bg-red-500/20', text: 'text-red-400' },
    Trips: { bg: 'bg-green-500/20', text: 'text-green-400' },
    Health: { bg: 'bg-blue-500/20', text: 'text-blue-400' },
    Learning: { bg: 'bg-purple-500/20', text: 'text-purple-400' },
    Personal: { bg: 'bg-gray-500/20', text: 'text-gray-400' },
};

const priorityConfig = {
    high: { color: 'text-red-500', fill: true },
    medium: { color: 'text-yellow-500', fill: false },
    low: { color: 'text-gray-500', fill: false },
};

interface TaskItemProps {
    task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
    const { toggleTask, deleteTask } = useStore();
    const categoryColor = categoryColors[task.category];
    const priorityStyle = priorityConfig[task.priority];

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="group flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-all border border-transparent hover:border-white/10"
        >
            {/* Checkbox */}
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="w-5 h-5 rounded border-2 border-teal-500 bg-transparent checked:bg-teal-600 cursor-pointer transition-all"
            />

            {/* Task Content */}
            <div className="flex-1 min-w-0">
                <p
                    className={`text-sm font-medium transition-all ${task.completed
                            ? 'line-through text-slate-500'
                            : 'text-slate-200'
                        }`}
                >
                    {task.title}
                </p>
            </div>

            {/* Category Badge */}
            <span
                className={`px-2 py-1 rounded-md text-xs font-medium ${categoryColor.bg} ${categoryColor.text}`}
            >
                {task.category}
            </span>

            {/* Priority Icon */}
            <Bookmark
                className={`w-4 h-4 ${priorityStyle.color} ${priorityStyle.fill ? 'fill-current' : ''
                    }`}
            />

            {/* Delete Button */}
            <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
            >
                <Trash2 className="w-4 h-4 text-red-400" />
            </Button>
        </motion.div>
    );
}
