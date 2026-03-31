export function isBookingValid(startTime, endTime) {
  return new Date(startTime) < new Date(endTime);
}