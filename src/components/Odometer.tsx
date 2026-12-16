import React, { useEffect, useState, useRef } from 'react';
import { soundEngine } from '../utils/audio';

interface OdometerProps {
  value: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatNumber?: boolean;
  className?: string;
}

export const Odometer: React.FC<OdometerProps> = ({
  value,
  duration = 1400,
  decimals = 0,
  prefix = '',
  suffix = '',
  formatNumber = true,
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const lastSoundTickRef = useRef<number>(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const startVal = 0;
    const endVal = value;
    let animationFrame: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Smooth deceleration curve (cubic-bezier ease-out)
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (endVal - startVal) * easeProgress;
      
      setDisplayValue(current);

      // Play subtle tick every ~5% step if value changed
      const currentInt = Math.floor(current);
      if (currentInt !== lastSoundTickRef.current && progress < 0.95) {
        if (Math.random() > 0.4) {
          soundEngine.playOdometerTick();
        }
        lastSoundTickRef.current = currentInt;
      }

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      } else {
        setDisplayValue(endVal);
      }
    };

    animationFrame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [value, duration]);

  const formatted = decimals > 0 
    ? displayValue.toFixed(decimals)
    : formatNumber 
      ? Math.round(displayValue).toLocaleString()
      : Math.round(displayValue).toString();

  return (
    <span className={`font-mono-num font-bold tracking-tight inline-block ${className}`}>
      {prefix}{formatted}{suffix}
    </span>
  );
};
