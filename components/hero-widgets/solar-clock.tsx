'use client';

import { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/glass-card';
import { Sunset } from 'lucide-react';
import { getSunsetCountdown } from '@/lib/solar';

export function SolarClock() {
    const [countdown, setCountdown] = useState(getSunsetCountdown());

    useEffect(() => {
        const interval = setInterval(() => {
            setCountdown(getSunsetCountdown());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const isPastSunset = countdown.totalMinutes < 0;

    return (
        <GlassCard className="flex flex-col justify-center items-center h-full">
            <Sunset className="w-10 h-10 text-orange-400 mb-2" />
            <div className="text-3xl font-bold text-white mb-1.5">
                {isPastSunset ? (
                    <span className="text-slate-400">Past Sunset</span>
                ) : (
                    <>
                        {countdown.hours}
                        <span className="text-teal-400">h</span> {countdown.minutes}
                        <span className="text-teal-400">m</span>
                    </>
                )}
            </div>
            <p className="text-slate-300 text-xs font-medium">
                {isPastSunset ? 'See you tomorrow' : 'Until Sunset'}
            </p>
        </GlassCard>
    );
}
