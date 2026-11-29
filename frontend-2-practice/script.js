const MONTHS_NOMINATIVE = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

const MONTHS_GENITIVE = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

const DAYS_OF_WEEK = [
  "воскресенье",
  "понедельник",
  "вторник",
  "среда",
  "четверг",
  "пятница",
  "суббота",
];

const SLOT_TIMES = ["10:00", "11:30", "13:00", "14:00", "15:30", "17:00", "18:30", "20:00"];

const today = startOfDay(new Date());

const state = {
  currentMonth: today.getMonth(),
  currentYear: today.getFullYear(),
  selectedDay: today.getDate(),
  selectedTime: null,
  slots: [],
};

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function compareDates(date1, date2) {
  const first = startOfDay(date1).getTime();
  const second = startOfDay(date2).getTime();
  if (first < second) return -1;
  if (first > second) return 1;
  return 0;
}

function isDateSelectable(day, month, year, currentToday) {
  return compareDates(new Date(year, month, day), currentToday) >= 0;
}

function buildCalendarGrid(year, month) {
  const firstWeekday = new Date(year, month, 1).getDay();
  const leadingEmpty = (firstWeekday + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];

  for (let index = 0; index < leadingEmpty; index += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks = [];
  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7));
  }
  return weeks;
}

function buildSlots(day, month, year) {
  const seed = year * 10000 + (month + 1) * 100 + day;
  const fullyBooked = seed % 9 === 0;
  return SLOT_TIMES.map(function (time, index) {
    return {
      time: time,
      busy: fullyBooked || (seed + index * 3) % 5 === 0,
    };
  });
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function selectedDate() {
  if (!state.selectedDay) return null;
  return new Date(state.currentYear, state.currentMonth, state.selectedDay);
}

function formatLongDate(date) {
  const weekday = capitalize(DAYS_OF_WEEK[date.getDay()]);
  return weekday + ", " + date.getDate() + " " + MONTHS_GENITIVE[date.getMonth()] + " " + date.getFullYear();
}

function loadSlotsForSelectedDay(pickDefault) {
  if (!state.selectedDay) {
    state.slots = [];
    state.selectedTime = null;
    return;
  }
  state.slots = buildSlots(state.selectedDay, state.currentMonth, state.currentYear);
  const stillFree = state.slots.some(function (slot) {
    return slot.time === state.selectedTime && !slot.busy;
  });
  if (!stillFree) state.selectedTime = null;
  if (pickDefault && !state.selectedTime) {
    const firstFree = state.slots.find(function (slot) {
      return !slot.busy;
    });
    state.selectedTime = firstFree ? firstFree.time : null;
  }
}

function onDayClick(event) {
  const day = Number(event.currentTarget.dataset.day);
  if (!isDateSelectable(day, state.currentMonth, state.currentYear, today)) return;
  state.selectedDay = day;
  state.selectedTime = null;
  loadSlotsForSelectedDay(false);
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function onTimeSlotClick(event) {
  const button = event.currentTarget;
  if (button.disabled) return;
  state.selectedTime = button.dataset.time;
  renderTimeSlots();
  updateBottomBar();
}

function shiftMonth(step) {
  const next = new Date(state.currentYear, state.currentMonth + step, 1);
  state.currentMonth = next.getMonth();
  state.currentYear = next.getFullYear();

  const daysInMonth = new Date(state.currentYear, state.currentMonth + 1, 0).getDate();
  let day = state.selectedDay;
  if (!day || day > daysInMonth || !isDateSelectable(day, state.currentMonth, state.currentYear, today)) {
    day = null;
    for (let candidate = 1; candidate <= daysInMonth; candidate += 1) {
      if (isDateSelectable(candidate, state.currentMonth, state.currentYear, today)) {
        day = candidate;
        break;
      }
    }
  }
  state.selectedDay = day;
  state.selectedTime = null;
  loadSlotsForSelectedDay(false);
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function renderCalendar() {
  const monthNode = document.querySelector("#calendar-month");
  const todayNode = document.querySelector("#calendar-today");
  const daysNode = document.querySelector("#calendar-days");

  monthNode.textContent = MONTHS_NOMINATIVE[state.currentMonth] + " " + state.currentYear;
  todayNode.textContent =
    "сегодня " + today.getDate() + " " + MONTHS_GENITIVE[today.getMonth()];

  const weeks = buildCalendarGrid(state.currentYear, state.currentMonth);
  daysNode.innerHTML = weeks
    .map(function (week) {
      return week
        .map(function (day) {
          if (!day) return '<span class="day day--empty"></span>';

          const selectable = isDateSelectable(day, state.currentMonth, state.currentYear, today);
          const picked = day === state.selectedDay;
          const slots = buildSlots(day, state.currentMonth, state.currentYear);
          const full = slots.every(function (slot) {
            return slot.busy;
          });
          const classes = ["day"];
          if (!selectable) classes.push("day--disabled");
          if (picked) classes.push("day--picked");
          if (full && selectable) classes.push("day--full");

          return (
            '<button class="' +
            classes.join(" ") +
            '" type="button" data-day="' +
            day +
            '"' +
            (picked ? ' aria-pressed="true"' : "") +
            (selectable ? "" : " disabled") +
            ">" +
            day +
            (full && selectable ? '<span class="day__dot"></span>' : "") +
            "</button>"
          );
        })
        .join("");
    })
    .join("");

  daysNode.querySelectorAll(".day[data-day]").forEach(function (button) {
    button.addEventListener("click", onDayClick);
  });
}

function renderTimeSlots() {
  const dateNode = document.querySelector("#slots-date");
  const captionNode = document.querySelector("#slots-caption");
  const gridNode = document.querySelector("#slots-grid");
  const date = selectedDate();

  if (!date) {
    dateNode.textContent = "День не выбран";
    captionNode.textContent = "В этом месяце нет свободных дней";
    gridNode.innerHTML = "";
    return;
  }

  dateNode.textContent =
    date.getDate() + " " + MONTHS_GENITIVE[date.getMonth()] + ", " + DAYS_OF_WEEK[date.getDay()];
  captionNode.textContent = state.selectedTime
    ? "Свободное время Артёма Волкова"
    : "Свободных окон нет";

  gridNode.innerHTML = state.slots
    .map(function (slot) {
      const picked = slot.time === state.selectedTime;
      const classes = ["slot"];
      if (slot.busy) classes.push("slot--busy");
      else if (picked) classes.push("slot--picked");
      else classes.push("slot--free");
      const label = slot.busy ? "занято" : picked ? "выбрано" : "свободно";
      return (
        '<button class="' +
        classes.join(" ") +
        '" type="button" data-time="' +
        slot.time +
        '"' +
        (slot.busy ? " disabled" : "") +
        (picked ? ' aria-pressed="true"' : "") +
        '><span class="slot__time">' +
        slot.time +
        '</span><span class="slot__state">' +
        label +
        "</span></button>"
      );
    })
    .join("");

  gridNode.querySelectorAll(".slot").forEach(function (button) {
    button.addEventListener("click", onTimeSlotClick);
  });
}

function updateBottomBar() {
  const summary = document.querySelector("#booking-summary");
  const date = selectedDate();
  if (!date) {
    summary.textContent = "Выберите день";
    return;
  }
  const text = formatLongDate(date);
  summary.textContent = state.selectedTime ? text + " • " + state.selectedTime : text + " • выберите время";
}

function onNextClick() {
  const hint = document.querySelector("#booking-hint");
  hint.hidden = false;
  if (!state.selectedDay || !state.selectedTime) {
    hint.textContent = "Сначала выберите свободное время.";
    return;
  }
  hint.textContent = "Можно переходить к контактам: " + formatLongDate(selectedDate()) + " • " + state.selectedTime + ".";
}

function setupMonthNavigation() {
  document.querySelector("#month-prev").addEventListener("click", function () {
    shiftMonth(-1);
  });
  document.querySelector("#month-next").addEventListener("click", function () {
    shiftMonth(1);
  });
  document.querySelector("#next-button").addEventListener("click", onNextClick);
}

function init() {
  loadSlotsForSelectedDay(true);
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
  setupMonthNavigation();
}

document.addEventListener("DOMContentLoaded", init);
