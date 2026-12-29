import { differenceInSeconds, formatDistance } from 'date-fns';
import { useEffect, useState } from 'react';

export default function useTimeAgo(date: Date, intervalMs = 1000) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  const seconds = Math.max(0, differenceInSeconds(now, date));

  if (seconds < 60) {
    return `${seconds} ${seconds === 1 ? 'second' : 'seconds'} ago`;
  }
  return formatDistance(date, now, { addSuffix: true });
}
