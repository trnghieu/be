// models/Vaccination.js
import mongoose from "mongoose"

const vaccinationSchema = new mongoose.Schema(
  {
    pet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pet",
      required: true,
    },
    vaccine: String,
    brand: String,
    date: String,
    nextDate: String,
    clinic: String,
  },
  { timestamps: true }
)

export default mongoose.model("Vaccination", vaccinationSchema)