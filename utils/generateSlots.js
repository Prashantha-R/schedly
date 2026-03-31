import dayjs from "dayjs";

export function generateSlots(start, end, duration) {
  const slots = [];
  let current = dayjs(start);
  const endTime = dayjs(end);

  while (current.add(duration, "minute").isBefore(endTime) || current.add(duration, "minute").isSame(endTime)) {
    slots.push(current.format("HH:mm"));
    current = current.add(duration, "minute");
  }

  return slots;
}