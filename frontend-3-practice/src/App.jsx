import { useState } from "react";
import Header from "./components/Header.jsx";
import StepBar from "./components/StepBar.jsx";
import CalendarHeader from "./components/CalendarHeader.jsx";
import CalendarGrid from "./components/CalendarGrid.jsx";
import TimeSlots from "./components/TimeSlots.jsx";
import BookingBottomBar from "./components/BookingBottomBar.jsx";
import Footer from "./components/Footer.jsx";
import { formatLongDate, isDateSelectable, startOfDay } from "./data/date.js";
import { buildSlots, firstFreeTime } from "./data/slots.js";

const today = startOfDay(new Date());
const openingSlots = buildSlots(today.getDate(), today.getMonth(), today.getFullYear());

export default function App() {
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedTime, setSelectedTime] = useState(firstFreeTime(openingSlots));
  const [slots, setSlots] = useState(openingSlots);
  const [hint, setHint] = useState("");

  const selectedDate = selectedDay ? new Date(currentYear, currentMonth, selectedDay) : null;

  function handleDayClick(day) {
    if (!isDateSelectable(day, currentMonth, currentYear, today)) return;
    setSelectedDay(day);
    setSelectedTime(null);
    setSlots(buildSlots(day, currentMonth, currentYear));
    setHint("");
  }

  function handleSlotClick(time) {
    setSelectedTime(time);
    setHint("");
  }

  function shiftMonth(step) {
    const next = new Date(currentYear, currentMonth + step, 1);
    const month = next.getMonth();
    const year = next.getFullYear();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let day = selectedDay;

    if (!day || day > daysInMonth || !isDateSelectable(day, month, year, today)) {
      day = null;
      for (let candidate = 1; candidate <= daysInMonth; candidate += 1) {
        if (isDateSelectable(candidate, month, year, today)) {
          day = candidate;
          break;
        }
      }
    }

    setCurrentMonth(month);
    setCurrentYear(year);
    setSelectedDay(day);
    setSelectedTime(null);
    setSlots(day ? buildSlots(day, month, year) : []);
    setHint("");
  }

  function handleNext() {
    if (!selectedDate || !selectedTime) {
      setHint("Сначала выберите свободное время.");
      return;
    }
    setHint(`Можно переходить к контактам: ${formatLongDate(selectedDate)} • ${selectedTime}.`);
  }

  return (
    <>
      <Header />
      <main className="page" id="top">
        <StepBar />
        <section className="booking" id="booking" aria-labelledby="booking-title">
          <h1 className="booking__title" id="booking-title">Выберите дату и время</h1>
          <p className="booking__lead">
            Показаны окна Артёма Волкова. Занятые времена перечёркнуты, прошедшие дни выбрать нельзя.
          </p>
          <div className="booking__columns">
            <section className="calendar" aria-label="Календарь">
              <CalendarHeader
                month={currentMonth}
                year={currentYear}
                today={today}
                onPrev={() => shiftMonth(-1)}
                onNext={() => shiftMonth(1)}
              />
              <div className="calendar__week" aria-hidden="true">
                <span>Пн</span>
                <span>Вт</span>
                <span>Ср</span>
                <span>Чт</span>
                <span>Пт</span>
                <span>Сб</span>
                <span>Вс</span>
              </div>
              <CalendarGrid
                year={currentYear}
                month={currentMonth}
                today={today}
                selectedDay={selectedDay}
                onDayClick={handleDayClick}
              />
              <p className="calendar__note">
                Красная точка — день без свободных окон. Приглушённые числа уже прошли.
              </p>
            </section>
            <TimeSlots
              date={selectedDate}
              slots={slots}
              selectedTime={selectedTime}
              onSlotClick={handleSlotClick}
            />
          </div>
          <BookingBottomBar
            date={selectedDate}
            selectedTime={selectedTime}
            hint={hint}
            onNext={handleNext}
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
