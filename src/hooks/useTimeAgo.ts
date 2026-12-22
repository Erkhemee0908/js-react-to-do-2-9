import { useEffect, useState } from 'react';
import { differenceInSeconds, formatDistanceToNow } from 'date-fns';

export function useTimeAgo(timestamp: number, intervalMs = 1000) {
  'use no memo'; // the result depends on the current time
  const [, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  const seconds = Math.max(0, differenceInSeconds(Date.now(), timestamp));
  if (seconds < 60) {
    return `${seconds} ${seconds === 1 ? 'second' : 'seconds'} ago`;
  }

  return formatDistanceToNow(timestamp, { addSuffix: true });
}
