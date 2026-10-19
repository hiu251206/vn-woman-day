import { useState, useEffect } from 'react';

export function useCountdown() {
  const [countdown, setCountdown] = useState(() => calculateCountdown());

  function calculateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();

    // October is month index 9 (0-indexed)
    const targetDate = new Date(currentYear, 9, 20, 0, 0, 0);
    const endOfTargetDate = new Date(currentYear, 9, 20, 23, 59, 59);

    const isToday = now >= targetDate && now <= endOfTargetDate;
    const isPassed = now > endOfTargetDate;

    let diff = targetDate.getTime() - now.getTime();
    let targetYear = currentYear;

    if (diff < 0) {
      if (isToday) {
        diff = 0;
      } else {
        const nextYearDate = new Date(currentYear + 1, 9, 20, 0, 0, 0);
        targetYear = currentYear + 1;
        diff = Math.max(0, nextYearDate.getTime() - now.getTime());
      }
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return {
      days,
      hours,
      minutes,
      seconds,
      isToday,
      isPassed,
      targetYear,
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(calculateCountdown());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return countdown;
}
