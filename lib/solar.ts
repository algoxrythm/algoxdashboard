import * as SunCalc from 'suncalc';

const NY_COORDS = { lat: 40.7128, lng: -74.0060 };

export interface SunsetCountdown {
    hours: number;
    minutes: number;
    totalMinutes: number;
}

export function getSunsetCountdown(): SunsetCountdown {
    const now = new Date();
    const times = SunCalc.getTimes(now, NY_COORDS.lat, NY_COORDS.lng);
    const sunset = times.sunset;

    const diffMs = sunset.getTime() - now.getTime();
    const totalMinutes = Math.floor(diffMs / 60000);

    return {
        hours: Math.floor(totalMinutes / 60),
        minutes: totalMinutes % 60,
        totalMinutes
    };
}
