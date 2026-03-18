// models/Pet.js
import mongoose from "mongoose"

const petSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    petName: String,
    species: String,
    breed: String,
    gender: String,
    birthDate: String,
    coatColor: String,
    weight: String,
    notes: String,
  },
  { timestamps: true }
)

export default mongoose.model("Pet", petSchema)