import express from "express"
import {
  getMedical,
  createMedical
} from "../controllers/medical.controller.js"

const router = express.Router()

router.get("/", getMedical)
router.post("/", createMedical)

export default router