import { useEffect, useState } from 'react';

const formatter = (timeZone: string) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

/** A ticking wall clock for the given IANA time zone, e.g. "Asia/Kolkata". */
export function useClock(timeZone: string): string {
  const [time, setTime] = useState(() => formatter(timeZone).format(new Date()));

  useEffect(() => {
    const fmt = formatter(timeZone);
    const id = window.setInterval(() => setTime(fmt.format(new Date())), 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return time;
}
