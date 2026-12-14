let bookings = [
  { id: 1, studentName: "أحمد محمد", deviceType: "لابتوب" }
];
let nextId = 2;

function getAllBookings() {
  return bookings;
}

function addBooking(studentName, deviceType) {
  const newBooking = {
    id: nextId++,
    studentName: studentName.trim(),
    deviceType: deviceType.trim()
  };
  bookings.push(newBooking);
  return newBooking;
}

function deleteBooking(id) {
  const index = bookings.findIndex(b => b.id === Number(id));
  if (index === -1) {
    return false;
  }
  bookings.splice(index, 1);
  return true;
}

module.exports = {
  getAllBookings,
  addBooking,
  deleteBooking
};
