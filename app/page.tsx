import { Sidebar } from '@/components/sidebar';
import { TasksRemaining } from '@/components/hero-widgets/tasks-remaining';
import { QuoteWidget } from '@/components/hero-widgets/quote-widget';
import { WorkTimer } from '@/components/hero-widgets/work-timer';
import { TaskCommand } from '@/components/task-command';
import { ProductivityViz } from '@/components/productivity-viz';

export default function Home() {
  return (
    <div className="h-screen bg-slate-950 p-2 lg:p-3 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_repeat(4,1fr)] gap-3 h-full w-full">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Hero Widgets Row */}
        <div className="lg:col-span-1">
          <TasksRemaining />
        </div>

        <div className="lg:col-span-2">
          <QuoteWidget />
        </div>

        <div className="lg:col-span-1 lg:row-span-2">
          <WorkTimer />
        </div>

        {/* Main Content Row */}
        <TaskCommand />
        <ProductivityViz />
      </div>
    </div>
  );
}
