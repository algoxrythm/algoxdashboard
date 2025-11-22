'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { useStore } from '@/lib/store';
import { CheckCircle2 } from 'lucide-react';

export function TasksRemaining() {
    const tasks = useStore((state) => state.tasks);
    const remainingCount = tasks.filter((t) => !t.completed).length;

    return (
        <GlassCard className="flex flex-col justify-center items-center h-full">
            <CheckCircle2 className="w-10 h-10 text-teal-400 mb-2" />
            <div className="text-5xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-1.5">
                {remainingCount}
            </div>
            <p className="text-slate-300 text-xs font-medium">Tasks Remaining Today</p>
        </GlassCard>
    );
}
