// routes/service.routes.js
import express from "express"
import { createBooking, getMyBookings } from "../controllers/service.controller.js"
import { protect } from "../middleware/auth.middleware.js"

const router = express.Router()

router.get("/", protect, getMyBookings)
router.post("/", protect, createBooking)

export default router