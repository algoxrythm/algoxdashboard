import { cn } from '@/lib/utils';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
    return (
        <div
            className={cn(
                'bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl p-4',
                className
            )}
        >
            {children}
        </div>
    );
}
