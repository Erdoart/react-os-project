import { useEffect, useState } from "react";

export const CurrentTime = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formattedDate = currentTime.toLocaleDateString("en-US");

  const formattedTime = currentTime.toLocaleTimeString("en-GB", {
    hour12: false,
  });

  return (
    <span className="text-xs font-bold cursor-pointer">
      {formattedDate} - {formattedTime}
    </span>
  );

  return (
    <span className="text-xs font-bold cursor-pointer">
      {formattedDate} - {formattedTime}
    </span>
  );
};
