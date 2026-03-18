// routes/pet.routes.js
import express from "express"
import {
  createPet,
  deletePet,
  getMyPets,
  updatePet,
} from "../controllers/pet.controller.js"
import { protect } from "../middleware/auth.middleware.js"

const router = express.Router()

router.get("/", protect, getMyPets)
router.post("/", protect, createPet)
router.put("/:id", protect, updatePet)
router.delete("/:id", protect, deletePet)

export default router