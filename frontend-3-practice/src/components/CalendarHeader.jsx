import { MONTHS_GENITIVE, MONTHS_NOMINATIVE } from "../data/date.js";

export default function CalendarHeader({ month, year, today, onPrev, onNext }) {
  return (
    <div className="calendar__head">
      <div className="calendar__title">
        <button className="calendar__nav" type="button" aria-label="Предыдущий месяц" onClick={onPrev}>
          ‹
        </button>
        <h2 className="calendar__month">
          {MONTHS_NOMINATIVE[month]} {year}
        </h2>
        <button className="calendar__nav" type="button" aria-label="Следующий месяц" onClick={onNext}>
          ›
        </button>
      </div>
      <p className="calendar__today">
        сегодня {today.getDate()} {MONTHS_GENITIVE[today.getMonth()]}
      </p>
    </div>
  );
}
