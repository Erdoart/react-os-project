import { Icon } from "@components/shared/Icon/Icon";

import { useEffect, useState } from "react";

export const BatteryLife = () => {
  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
  useEffect(() => {
    const setupBattery = async () => {
      if (!("getBattery" in navigator)) {
        return;
      }
      const battery = await (navigator as any).getBattery();
      console.log("Battery level:", battery.level);
      setBatteryLevel(Math.round(battery.level * 100));

      battery.addEventListener("levelchange", () => {
        setBatteryLevel(Math.round(battery.level * 100));
      });
    };
    setupBattery();
  }, []);

  return (
    <div className="flex items-center mr-4 gap-x-1">
      <span className="text-xs font-bold cursor-pointer">
        {batteryLevel !== null ? `${batteryLevel}%` : "N/A"}
      </span>

      <Icon icon="battery-life" className="w-[20px]" />
    </div>
  );
};
