const express = require('express');
const { getAllBookings, addBooking, deleteBooking } = require('./data/bookings');

const app = express();
const PORT = 3000;

app.use(express.json());

// 1. مسار عرض جميع الحجوزات
app.get('/api/bookings', (req, res) => {
  res.status(200).json(getAllBookings());
});

// 2. مسار إضافة حجز جديد مع التحقق من المدخلات
app.post('/api/bookings', (req, res) => {
  const { studentName, deviceType } = req.body;

  if (!studentName || typeof studentName !== 'string' || !studentName.trim() ||
      !deviceType || typeof deviceType !== 'string' || !deviceType.trim()) {
    return res.status(400).json({
      error: "خطأ في المدخلات: يجب إدخال اسم المتدرب (studentName) ونوع الجهاز (deviceType)."
    });
  }

  const created = addBooking(studentName, deviceType);
  res.status(201).json(created);
});

// 3. مسار إلغاء وحذف حجز
app.delete('/api/bookings/:id', (req, res) => {
  if (!deleteBooking(req.params.id)) {
    return res.status(404).json({
      error: "الحجز غير موجود."
    });
  }
  res.status(200).json({ message: "تم إلغاء وحذف الحجز بنجاح." });
});

app.listen(PORT, () => {
  console.log(`Server is running successfully on port ${PORT}`);
});
