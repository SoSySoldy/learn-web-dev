import { formatLongDate } from "../data/date.js";

export default function BookingBottomBar({ date, selectedTime, hint, onNext }) {
  let summary = "Выберите день";
  if (date) {
    summary = formatLongDate(date) + (selectedTime ? ` • ${selectedTime}` : " • выберите время");
  }

  return (
    <>
      <div className="booking__bar">
        <p className="booking__summary">{summary}</p>
        <button className="button button--primary" type="button" onClick={onNext}>
          Далее
        </button>
      </div>
      {hint && <p className="booking__hint">{hint}</p>}
    </>
  );
}
