import { useEffect, useState } from 'react';
import { differenceInSeconds, formatDistanceToNow } from 'date-fns';

export function useTimeAgo(timestamp: number, intervalMs = 1000) {
  'use no memo';
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  const seconds = Math.max(0, differenceInSeconds(now, timestamp));
  if (seconds < 60) {
    return `${seconds} ${seconds === 1 ? 'second' : 'seconds'} ago`;
  }

  return formatDistanceToNow(timestamp, { addSuffix: true });
}
