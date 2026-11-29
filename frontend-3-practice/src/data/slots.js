const SLOT_TIMES = ["10:00", "11:30", "13:00", "14:00", "15:30", "17:00", "18:30", "20:00"];

export function buildSlots(day, month, year) {
  const seed = year * 10000 + (month + 1) * 100 + day;
  const fullyBooked = seed % 9 === 0;
  return SLOT_TIMES.map((time, index) => ({
    time,
    busy: fullyBooked || (seed + index * 3) % 5 === 0,
  }));
}

export function firstFreeTime(slots) {
  const free = slots.find((slot) => !slot.busy);
  return free ? free.time : null;
}

export function isDayFullyBooked(day, month, year) {
  return buildSlots(day, month, year).every((slot) => slot.busy);
}
