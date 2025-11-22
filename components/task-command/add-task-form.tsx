'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { TaskCategory, TaskPriority } from '@/types';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export function AddTaskForm() {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState<TaskCategory>('Personal');
    const [priority, setPriority] = useState<TaskPriority>('medium');
    const addTask = useStore((state) => state.addTask);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        addTask({
            title: title.trim(),
            category,
            priority,
            completed: false,
        });

        setTitle('');
        setCategory('Personal');
        setPriority('medium');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-2 mt-3 pt-3 border-t border-white/10">
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Add a new task..."
                className="w-full px-3 py-1.5 text-sm bg-white/5 border border-white/10 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />

            <div className="flex gap-1.5">
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TaskCategory)}
                    className="flex-1 px-2 py-1.5 bg-white/5 border border-white/10 rounded-lg text-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                    <option value="SAAS">SAAS</option>
                    <option value="Trips">Trips</option>
                    <option value="Health">Health</option>
                    <option value="Learning">Learning</option>
                    <option value="Personal">Personal</option>
                </select>

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as TaskPriority)}
                    className="flex-1 px-2 py-1.5 bg-white/5 border border-white/10 rounded-lg text-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>

                <Button type="submit" size="icon">
                    <Plus className="w-5 h-5" />
                </Button>
            </div>
        </form>
    );
}
