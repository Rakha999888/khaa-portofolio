import { useEffect, useState } from 'react';

// Real local time (WIB, used for Medan), updated every 20 seconds.
const format = (tz) =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date());

const Clock = ({ timeZone }) => {
  const [time, setTime] = useState(() => format(timeZone));
  useEffect(() => {
    const id = setInterval(() => setTime(format(timeZone)), 20000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
};

export default Clock;
