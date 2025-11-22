'use client';

import { cn } from '@/lib/utils';

export function Sidebar() {
    const currentHour = new Date().getHours();
    const greeting =
        currentHour < 12
            ? 'Good Morning'
            : currentHour < 18
                ? 'Good Afternoon'
                : 'Good Evening';

    return (
        <div className="hidden lg:flex flex-col h-full sticky top-0">
            {/* User Section */}
            <div className="mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-cyan-600 p-1 mb-3">
                    <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-xl font-bold text-white">
                        A
                    </div>
                </div>
                <h2 className="text-xl font-bold text-white mb-1">{greeting}</h2>
                <p className="text-slate-400 text-xs">Ready to conquer today?</p>
            </div>
        </div>
    );
}
