import { DAYS_OF_WEEK, MONTHS_GENITIVE } from "../data/date.js";

export default function TimeSlots({ date, slots, selectedTime, onSlotClick }) {
  if (!date) {
    return (
      <section className="slots" aria-label="Свободное время">
        <h2 className="slots__date">День не выбран</h2>
        <p className="slots__caption">В этом месяце нет свободных дней</p>
        <div className="slots__grid" />
      </section>
    );
  }

  return (
    <section className="slots" aria-label="Свободное время">
      <h2 className="slots__date">
        {`${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]}, ${DAYS_OF_WEEK[date.getDay()]}`}
      </h2>
      <p className="slots__caption">
        {selectedTime ? "Свободное время Артёма Волкова" : "Свободных окон нет"}
      </p>
      <div className="slots__grid">
        {slots.map((slot) => {
          const picked = slot.time === selectedTime;
          const className = [
            "slot",
            slot.busy ? "slot--busy" : picked ? "slot--picked" : "slot--free",
          ].join(" ");
          const label = slot.busy ? "занято" : picked ? "выбрано" : "свободно";
          return (
            <button
              className={className}
              type="button"
              key={slot.time}
              disabled={slot.busy}
              aria-pressed={picked || undefined}
              onClick={() => onSlotClick(slot.time)}
            >
              <span className="slot__time">{slot.time}</span>
              <span className="slot__state">{label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
