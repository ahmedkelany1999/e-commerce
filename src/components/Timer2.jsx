import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function useCountdown(initialTarget = "2025-06-14T12:00:00") {
  const getEndDate = () => {
    const now = new Date();
    const target = new Date(initialTarget);
    return now >= target ? new Date(now.getTime() + WEEK_MS) : target;
  };

  const getTimeLeft = (endDate) => {
    const diff = endDate - new Date();
    if (diff <= 0) return null;
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [endDate, setEndDate] = useState(getEndDate);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(getEndDate()));

  useEffect(() => {
    const interval = setInterval(() => {
      const updated = getTimeLeft(endDate);
      if (!updated) {
        const newEnd = new Date(Date.now() + WEEK_MS);
        setEndDate(newEnd);
        setTimeLeft(getTimeLeft(newEnd));
      } else {
        setTimeLeft(updated);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [endDate]);

  return timeLeft;
}

function Timer2() {
  const { t } = useTranslation();
  const timeLeft = useCountdown();
  if (!timeLeft) return null;

  const format = (n) => (n < 10 ? `0${n}` : n);
  const units = [
    { label: t("flashSales.days"), value: timeLeft.days },
    { label: t("flashSales.hours"), value: timeLeft.hours },
    { label: t("flashSales.minutes"), value: timeLeft.minutes },
    { label: t("flashSales.seconds"), value: timeLeft.seconds },
  ];

  return (
    <div className="bg-black/70 rounded-xl px-6 py-4 w-fit mx-auto text-center shadow-md">
      <div className="text-white font-semibold text-sm mb-2 flex items-center justify-center gap-2">
        ⏰ <span>{t("musicOffer.limitedTimeOffer")}</span>
      </div>

      <div className="flex justify-center text-2xl sm:text-3xl font-bold text-green-400 space-x-3 sm:space-x-5">
        {units.map((u, i) => (
          <div key={u.label} className="flex items-center">
            <span>{format(u.value)}</span>
            {i !== units.length - 1 && <span className="text-white px-1">:</span>}
          </div>
        ))}
      </div>

      <div className="text-gray-400 text-xs sm:text-sm mt-2">
        Days : Hours : Minutes : Seconds
      </div>
    </div>
  );
}

export default Timer2;
