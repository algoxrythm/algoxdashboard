'use client';

import { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function WorkTimer() {
    const [isRunning, setIsRunning] = useState(false);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const TARGET_HOURS = 8;
    const TARGET_SECONDS = TARGET_HOURS * 3600;

    // Load saved time from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('work-timer');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                setElapsedSeconds(data.elapsed || 0);
                setIsRunning(data.running || false);
            } catch (e) {
                console.error('Failed to load timer state:', e);
            }
        }
    }, []);

    // Timer tick
    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isRunning) {
            interval = setInterval(() => {
                setElapsedSeconds(prev => {
                    const newValue = prev + 1;
                    // Save to localStorage
                    localStorage.setItem('work-timer', JSON.stringify({
                        elapsed: newValue,
                        running: true,
                    }));
                    return newValue;
                });
            }, 1000);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isRunning]);

    // Save running state when it changes
    useEffect(() => {
        if (!isRunning && elapsedSeconds > 0) {
            localStorage.setItem('work-timer', JSON.stringify({
                elapsed: elapsedSeconds,
                running: false,
            }));
        }
    }, [isRunning, elapsedSeconds]);

    const toggleTimer = () => {
        setIsRunning(!isRunning);
    };

    const resetTimer = () => {
        setIsRunning(false);
        setElapsedSeconds(0);
        localStorage.removeItem('work-timer');
    };

    // Format time as HH:MM:SS
    const formatTime = (seconds: number) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = Math.min((elapsedSeconds / TARGET_SECONDS) * 100, 100);
    const isComplete = elapsedSeconds >= TARGET_SECONDS;

    return (
        <GlassCard className="flex flex-col h-full">
            {/* Centered Content Container */}
            <div className="flex-1 flex flex-col items-center justify-center">
                <Timer className={`w-14 h-14 mb-4 ${isComplete ? 'text-green-400' : 'text-orange-400'}`} />

                {/* Time Display */}
                <div className="text-5xl font-bold text-white mb-3">
                    {formatTime(elapsedSeconds)}
                </div>

                <p className="text-sm text-slate-300 font-medium mb-6">
                    {isComplete ? 'Goal Reached! 🎉' : 'Work Time Tracked'}
                </p>

                {/* Progress Bar */}
                <div className="w-full max-w-xs bg-slate-800/50 rounded-full h-3 mb-4 overflow-hidden">
                    <div
                        className={`h-full rounded-full transition-all duration-500 ${isComplete
                                ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                                : 'bg-gradient-to-r from-teal-500 to-cyan-500'
                            }`}
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Progress Text */}
                <p className="text-sm text-slate-400 mb-6">
                    {progress.toFixed(1)}% of {TARGET_HOURS}h goal
                </p>

                {/* Controls */}
                <div className="flex gap-3 justify-center">
                    <Button
                        variant={isRunning ? 'outline' : 'default'}
                        size="default"
                        onClick={toggleTimer}
                        className="min-w-[120px]"
                    >
                        {isRunning ? (
                            <>
                                <Pause className="w-4 h-4 mr-2" />
                                Pause
                            </>
                        ) : (
                            <>
                                <Play className="w-4 h-4 mr-2" />
                                Start
                            </>
                        )}
                    </Button>
                    <Button
                        variant="ghost"
                        size="default"
                        onClick={resetTimer}
                        disabled={elapsedSeconds === 0}
                    >
                        <RotateCcw className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </GlassCard>
    );
}
