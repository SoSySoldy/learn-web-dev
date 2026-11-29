import { buildCalendarGrid, isDateSelectable } from "../data/date.js";
import { isDayFullyBooked } from "../data/slots.js";

export default function CalendarGrid({ year, month, today, selectedDay, onDayClick }) {
  const weeks = buildCalendarGrid(year, month);

  return (
    <div className="calendar__days">
      {weeks.map((week, weekIndex) =>
        week.map((day, dayIndex) => {
          const key = weekIndex * 7 + dayIndex;
          if (!day) return <span className="day day--empty" key={key} />;

          const selectable = isDateSelectable(day, month, year, today);
          const picked = day === selectedDay;
          const full = selectable && isDayFullyBooked(day, month, year);
          const className = [
            "day",
            !selectable ? "day--disabled" : "",
            picked ? "day--picked" : "",
            full ? "day--full" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              className={className}
              type="button"
              key={key}
              disabled={!selectable}
              aria-pressed={picked || undefined}
              onClick={() => onDayClick(day)}
            >
              {day}
              {full && <span className="day__dot" />}
            </button>
          );
        })
      )}
    </div>
  );
}
