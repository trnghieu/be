import express from "express"
import {
  getVaccinations,
  createVaccination,
  deleteVaccination
} from "../controllers/vaccination.controller.js"

const router = express.Router()

router.get("/", getVaccinations)
router.post("/", createVaccination)
router.delete("/:id", deleteVaccination)

export default router