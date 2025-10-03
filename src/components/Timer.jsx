import { useEffect, useState } from "react";
import Title from "./Title";
import { useTranslation } from "react-i18next";

function Timer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const getNextEndDate = () => {
      const now = new Date();
      const next = new Date();
      next.setHours(12, 0, 0, 0);
      if (now >= next) next.setDate(next.getDate() + 1);
      return next;
    };

    let endDate = getNextEndDate();

    const updateTimer = () => {
      const diff = endDate - new Date();
      if (diff <= 0) endDate = getNextEndDate();

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num) => (num < 10 ? `0${num}` : num);
  const { t } = useTranslation();


  const units = [
    { key: "days", value: timeLeft.days },
    { key: "hours", value: timeLeft.hours },
    { key: "minutes", value: timeLeft.minutes },
    { key: "seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-30">
      <Title title={t("flashSales.flashSales")} />
      <div className="gap-4 hidden md:flex">
        {units.map((u, idx) => (
          <div key={u.key} className="flex items-center">
            <div className="flex flex-col items-start justify-center">
              <p className="text-xs font-medium">{t(`flashSales.${u.key}`)}</p>
              <p className="text-3xl font-bold inter">{formatNumber(u.value)}</p>
            </div>
            {idx < units.length - 1 && (
              <div className="flex flex-col items-center justify-center gap-2 mx-2">
                <span className="w-1 h-1 bg-blue-600 rounded-full" />
                <span className="w-1 h-1 bg-blue-600 rounded-full" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Timer;
