'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { useStore } from '@/lib/store';
import { TaskItem } from './task-item';
import { AddTaskForm } from './add-task-form';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

export function TaskCommand() {
    const tasks = useStore((state) => state.tasks);

    return (
        <GlassCard className="col-span-1 lg:col-span-2 flex flex-col h-full overflow-hidden">
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-bold text-white">Today's Tasks</h2>
                <Button variant="outline" size="sm" disabled>
                    <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                    <span className="text-xs">Advice?</span>
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-1.5 mb-3 min-h-0">
                {tasks.length === 0 ? (
                    <p className="text-center text-slate-400 py-8">
                        No tasks yet. Add one below!
                    </p>
                ) : (
                    tasks.map((task) => <TaskItem key={task.id} task={task} />)
                )}
            </div>

            <AddTaskForm />
        </GlassCard>
    );
}
