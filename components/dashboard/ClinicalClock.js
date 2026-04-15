"use client";
import { useState, useEffect } from "react";

export default function ClinicalClock() {
    const [time, setTime] = useState(null);

    useEffect(() => {
        setTime(new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="flex flex-col items-end">
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-1">Clinic Local Time</div>
            <div className="text-3xl font-black text-text-main tracking-tighter tabular-nums drop-shadow-sm font-mono">
                {time || "--:--:--"}
            </div>
        </div>
    );
}
