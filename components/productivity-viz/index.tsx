'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useStore } from '@/lib/store';
import { TaskCategory } from '@/types';

interface ChartDataItem {
    name: string;
    value: number;
    color: string;
}

const categoryColors: Record<TaskCategory, string> = {
    'SAAS': '#ef4444',
    'Trips': '#10b981',
    'Health': '#3b82f6',
    'Learning': '#a855f7',
    'Personal': '#6b7280',
};

export function ProductivityViz() {
    const tasks = useStore((state) => state.tasks);

    // Calculate task distribution by category
    const categoryData: ChartDataItem[] = [];
    const categoryCounts: Record<string, { total: number; completed: number }> = {};

    // Count tasks by category
    tasks.forEach(task => {
        if (!categoryCounts[task.category]) {
            categoryCounts[task.category] = { total: 0, completed: 0 };
        }
        categoryCounts[task.category].total++;
        if (task.completed) {
            categoryCounts[task.category].completed++;
        }
    });

    // Create chart data with completion percentages
    Object.entries(categoryCounts).forEach(([category, counts]) => {
        const completionRate = counts.total > 0 ? (counts.completed / counts.total) * 100 : 0;
        if (counts.total > 0) {
            categoryData.push({
                name: `${category} (${counts.completed}/${counts.total})`,
                value: completionRate,
                color: categoryColors[category as TaskCategory] || '#6b7280',
            });
        }
    });

    // Calculate overall completion
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const overallCompletion = totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : '0';

    // If no tasks, show placeholder
    const displayData = categoryData.length > 0 ? categoryData : [
        { name: 'No Tasks', value: 100, color: '#6b7280' }
    ];

    return (
        <GlassCard className="col-span-1 lg:col-span-2 flex flex-col h-full overflow-hidden">
            <h2 className="text-xl font-bold text-white mb-3">Task Completion by Category</h2>

            <div className="flex-1 flex flex-col items-center justify-center relative min-h-0">
                <ResponsiveContainer width="100%" height="60%">
                    <PieChart>
                        <Pie
                            data={displayData as any}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={2}
                            dataKey="value"
                        >
                            {displayData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                {/* Center Label - Positioned absolutely over the chart */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center bg-slate-950/80 px-6 py-4 rounded-xl backdrop-blur-sm">
                        <div className="text-5xl font-bold text-white drop-shadow-lg">{overallCompletion}%</div>
                        <div className="text-sm text-slate-300 font-medium mt-1">Completed</div>
                    </div>
                </div>

                {/* Legend */}
                <div className="mt-3 grid grid-cols-2 gap-2 w-full text-xs">
                    {categoryData.length > 0 ? (
                        categoryData.map((item) => (
                            <div key={item.name} className="flex items-center gap-1.5">
                                <div
                                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: item.color }}
                                />
                                <span className="text-slate-300 truncate">{item.name}</span>
                                <span className="text-slate-400 ml-auto flex-shrink-0">{item.value.toFixed(0)}%</span>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-2 text-center text-slate-400 py-4">
                            Add tasks to see completion breakdown
                        </div>
                    )}
                </div>
            </div>
        </GlassCard>
    );
}
