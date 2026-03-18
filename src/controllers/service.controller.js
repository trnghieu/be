// controllers/service.controller.js
import ServiceBooking from "../models/ServiceBooking.js"
import Pet from "../models/Pet.js"

export const createBooking = async (req, res) => {
  try {
    const { pet, serviceName, bookingDate, note } = req.body

    const petExists = await Pet.findOne({
      _id: pet,
      owner: req.user.id,
    })

    if (!petExists) {
      return res.status(404).json({ message: "Pet không tồn tại hoặc không thuộc user này" })
    }

    const booking = await ServiceBooking.create({
      user: req.user.id,
      pet,
      serviceName,
      bookingDate,
      note,
    })

    res.status(201).json(booking)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await ServiceBooking.find({ user: req.user.id })
      .populate("pet", "petName species breed")
      .sort({ createdAt: -1 })

    res.json(bookings)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}