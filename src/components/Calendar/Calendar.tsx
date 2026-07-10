import React, { useState, useMemo } from "react";
import {
  generateCalendarGrid,
  WEEKDAYS,
  MONTHS,
  isSameDay,
} from "./Calendar.utils";
import type { CalendarDay } from "./Calendar.utils";
import styles from "./Calendar.module.scss";

interface CalendarProps {
  value?: Date;
  onChange?: (date: Date) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ value, onChange }) => {
  const [navDate, setNavDate] = useState<Date>(value || new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(value);

  const gridDays = useMemo(() => generateCalendarGrid(navDate), [navDate]);

  const handlePrevMonth = (): void => {
    setNavDate(new Date(navDate.getFullYear(), navDate.getMonth() - 1, 1));
  };

  const handleNextMonth = (): void => {
    setNavDate(new Date(navDate.getFullYear(), navDate.getMonth() + 1, 1));
  };

  const handleDateSelect = (day: CalendarDay): void => {
    setSelectedDate(day.date);
    setNavDate(day.date); // Synchronize active viewport view
    if (onChange) {
      onChange(day.date);
    }
  };

  return (
    <div className={styles.calendarContainer}>
      {/* Header Viewport Controller */}
      <header className={styles.calendarHeader}>
        <button
          onClick={handlePrevMonth}
          type="button"
          className={styles.navButton}
        >
          &lsaquo;
        </button>
        <h2 className={styles.currentMonthYear}>
          {MONTHS[navDate.getMonth()]} {navDate.getFullYear()}
        </h2>
        <button
          onClick={handleNextMonth}
          type="button"
          className={styles.navButton}
        >
          &rsaquo;
        </button>
      </header>

      {/* Days Matrix Layout Grid */}
      <div className={styles.calendarGrid}>
        {/* Days of Week Header Elements */}
        {WEEKDAYS.map((day) => (
          <div key={day} className={styles.weekdayLabel}>
            {day}
          </div>
        ))}

        {/* Date Blocks */}
        {gridDays.map((day, idx) => {
          const isSelected = selectedDate
            ? isSameDay(day.date, selectedDate)
            : false;

          const dayClasses = [
            styles.dayCell,
            !day.isCurrentMonth && styles.isOutsideMonth,
            day.isToday && styles.isToday,
            isSelected && styles.isSelected,
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={idx}
              type="button"
              className={dayClasses}
              onClick={() => handleDateSelect(day)}
            >
              <span className={styles.dateNumber}>{day.date.getDate()}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
